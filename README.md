# Isha Talegaonkar — Portfolio

Static personal site (About, Resume, Blog) served with GitHub Pages. No build step.

## Local preview

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy

Push to a repo named `isha-talegaonkar.github.io` (or any repo with Pages enabled on the `main` branch, root folder).

## Add a book to the library

Add one Markdown file to `library-books/` and push it to `main`. The library page discovers Markdown files in that folder automatically. Use this format:

```md
---
title: Book title
author: Author name
finished: March 2027
rating: 4 / 5
cover: teal
storygraph: https://app.thestorygraph.com/books/...
---

Write your review here. Separate paragraphs with a blank line. **Bold**, *italic*, and `code` are supported.
```

Books are placed on the shelf in the order you finished them, using `finished` ("2027", "March 2027", "14 March 2027" or "2027-03-14" all work). A newly finished book lands after the rest, takes over one filler spine, and every book already on the shelf stays exactly where it is. Books without a `finished` date go last. You don't need to set `order`.

Only `title` and `author` are required. The review body can be left blank and added later. `finished`, `rating`, `cover`, `coverImage` and `storygraph` are optional.

`cover` is the spine colour. Use one of the palette names (`teal`, `navy`, `forest`, `olive`, `mustard`, `orange`, `red`, `pink`, `blush`, `cream`, `mint`, `plum`, `sand`) or a hex code like `'#54765f'`. Leave it out and a colour is picked from the title. The spine pattern, height and any little flower on top are also derived from the title, so each book always looks the same.

Beside the shelf is a Reading log listing every book with a small cover, title and author, grouped by year. Hovering an entry highlights that book on the shelf, and hovering a book highlights its entry. On phones the log sits below the shelf.

Clicking a book opens a card with its real cover, looked up on [Open Library](https://openlibrary.org/dev/docs/api/covers) by title and author. If it picks the wrong edition or finds nothing, add `coverImage: https://...` to the front matter to use a specific image.

The shelves are padded out with filler spines and plants so the bookcase always looks full and fits on one screen. Your books are the ones with a bookmark ribbon. As you add more, they replace the fillers, and new shelves appear when the existing ones get crowded.

The page lists `library-books/` through the GitHub API when it's on GitHub Pages, and through the folder listing during local preview (`python3 -m http.server`).
