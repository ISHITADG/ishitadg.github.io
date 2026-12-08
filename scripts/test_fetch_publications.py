import tempfile
import unittest
from datetime import datetime
from pathlib import Path
from unittest.mock import patch

import fetch_publications


class PublicationImportTests(unittest.TestCase):
    def publication(self, title):
        return {
            "title": title,
            "authors": "Ishita Dasgupta",
            "venue": "",
            "year": 2026,
            "citations": 0,
            "link": "https://scholar.google.com/citations?citation_for_view=example",
            "date": datetime(2026, 1, 1),
        }

    def test_scholar_import_is_an_unpublished_draft(self):
        _, content = fetch_publications.generate_markdown(
            self.publication("Unverified Scholar entry"), 0
        )
        front_matter = content.split("---", 2)[1]
        self.assertIn("\npublished: false\n", front_matter)
        self.assertNotIn("peer_reviewed: true", front_matter)

    def test_import_preserves_curated_entry_and_saves_new_draft(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            output = root / "_publications"
            output.mkdir()
            curated = self.publication("Verified paper")
            filename, _ = fetch_publications.generate_markdown(curated, 0)
            existing = output / filename
            original = "---\npeer_reviewed: true\nlink: https://publisher.example/paper\n---\n"
            existing.write_text(original)

            with patch.object(fetch_publications, "OUTPUT_DIR", output), patch.object(
                fetch_publications, "__file__", str(root / "scripts" / "fetch_publications.py")
            ):
                fetch_publications.save_publications(
                    [curated, self.publication("New Scholar entry")]
                )

            self.assertEqual(existing.read_text(), original)
            self.assertIn(
                "\npublished: false\n",
                (output / "2026-new-scholar-entry.md").read_text(),
            )


if __name__ == "__main__":
    unittest.main()
