import json
from pathlib import Path
import unittest


ROOT = Path(__file__).resolve().parents[1]
PAPERS = json.loads((ROOT / "_data/research_highlights.json").read_text(encoding="utf-8"))


class PaperAuthorRolesTest(unittest.TestCase):
    def test_publication_groups_for_volunteer_and_influencer_papers(self):
        page = (ROOT / "_pages/publications.md").read_text(encoding="utf-8")
        corresponding = page.split('id="corresponding-author-publications"', 1)[1].split("</details>", 1)[0]
        other = page.split('id="other-author-publications"', 1)[1].split("</details>", 1)[0]
        for doi in ("10.3389/fpsyg.2022.883150", "10.1080/10494820.2024.2444533"):
            with self.subTest(doi=doi):
                self.assertNotIn(doi, corresponding)
                self.assertEqual(other.count(f"](https://doi.org/{doi})"), 1)

    def test_corresponding_stars_before_commas_cannot_start_markdown_italics(self):
        page = (ROOT / "_pages/publications.md").read_text(encoding="utf-8")
        for number, line in enumerate(page.splitlines(), 1):
            if line.startswith("- ") and "https://doi.org/" in line:
                byline = line.split("(", 1)[0]
                self.assertNotIn(".*,", byline, f"Escape the author marker on line {number}")

    def test_roles_are_unique_existing_names_in_byline_order(self):
        for paper in PAPERS:
            for field in ("co_first_authors", "corresponding_authors"):
                with self.subTest(paper=paper["slug"], field=field):
                    names = paper.get(field, [])
                    self.assertIsInstance(names, list)
                    self.assertEqual(len(names), len(set(names)))
                    self.assertTrue(all(name in paper["authors"] for name in names))
                    self.assertEqual(names, [name for name in paper["authors"] if name in names])
                    if field == "co_first_authors" and names:
                        self.assertGreaterEqual(len(names), 2)

    def test_names_and_citations_do_not_contain_display_markers(self):
        for paper in PAPERS:
            with self.subTest(paper=paper["slug"]):
                for value in paper["authors"] + [paper["citation_text"]]:
                    self.assertNotRegex(value, r"[#*]")

    def test_verified_roles_for_existing_detail_pages(self):
        # Sources and the two author-confirmed IJME records are listed in docs/paper-author-roles.md.
        expected = {
            "metaclassroom-programming-education": ([], ["Yuanyuan Li"]),
            "generative-ai-education-policy-framework": ([], ["Xiaoqing Gu"]),
            "aigc-adoption-ai-literacy-fsqca": ([], ["Xiaojiao Chen"]),
            "ai-self-regulated-learning-meta-analysis": (["Jun Xu", "Yuying Luo"], ["Yonghe Wu"]),
            "chatgpt-programming-ai-literacy": ([], ["Chengliang Wang"]),
            "ai-agents-collaborative-programming": (["Haoming Wang", "Chengliang Wang"], ["Xianlong Xu"]),
            "human-ai-collaborative-learning-ecosystem": (["Zihan Xiao", "Haoming Wang"], ["Haoming Wang", "Chengliang Wang"]),
            "aigc-education-systematic-review": ([], ["Chengliang Wang"]),
            "genai-agents-education-systematic-review": ([], ["Chengliang Wang"]),
            "ai-agent-school-dual-memory": (["Sheng Jin", "Haoming Wang"], ["Haoming Wang", "Chengliang Wang"]),
            "classroom-emotion-image-dataset": ([], ["Haoming Wang"]),
            "genai-business-schools-valence-adoption": ([], ["Chengliang Wang"]),
            "genai-business-schools-information-adoption": ([], ["Chengliang Wang"]),
        }
        indexed = {paper["slug"]: paper for paper in PAPERS}
        for slug, (co_first, corresponding) in expected.items():
            with self.subTest(paper=slug):
                self.assertIn(slug, indexed)
                self.assertEqual(indexed[slug].get("co_first_authors", []), co_first)
                self.assertEqual(indexed[slug].get("corresponding_authors", []), corresponding)


if __name__ == "__main__":
    unittest.main()
