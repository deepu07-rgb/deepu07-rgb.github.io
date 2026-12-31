# How to update your website

Everything can be done on github.com, in the browser. The site rebuilds itself a minute or two after you save.

## How the city works

Each building is a **theme**, not a single tool. When you add a tool, a new window lights up in its building, and the tool appears inside. You never need to redraw anything.

## Add a tool

1. Open the `_tools` folder and choose **Add file**, then **Create new file**.
2. Name it like `my-tool.md` and paste the text from `templates/new-tool.md`.
3. Set `theme:` to one of `data-analysis`, `office-productivity`, `games`, `cyber-defence` or `workshop`.
4. Choose **Commit changes**.
5. If the building still says "Being filled now", open its file in `_themes` and delete the line `filling: true`.

A tool with no theme, or a misspelt one, appears in the Workshop, so it never gets lost.

## Add a game

1. Put the Windows file on a Release of your `games` repository on GitHub, and copy its link.
2. Upload the screenshots to `assets/img/games/my-game`.
3. In `_tools`, create `my-game.md` from `templates/new-game.md`. The page builds the buttons, install steps, the Windows note and the freeware notice from it.
4. Do the same in `_downloads`, copying another game's file there.

If the game runs in a browser, upload its web files to `play/my-game` and add `play: /play/my-game/`.

## Tools you're still building

Open the theme's file in `_themes` and add a line under `coming:` that says what it is. It shows as "Being built", or as the words you put after `coming_label:`. Delete the line when the tool itself is ready.

## Add a new building

Create a file in `_themes`, copying one that's there, with a new `title` and the next `order` number. There's room in the city for three more buildings. Colours are `blue`, `red`, `yellow` and `teal`.

## Skills and CV

- **Skills:** each skill is one line in `_data/skills.yml`, with a few words on where you used it. It becomes a kite.
- **CV:** everything is in `_data/cv.yml`, including `hobbies`. Leave out your phone number, home address and date of birth, because the page is public.

## Add a blog post

1. In the `_posts` folder, create a file with the date first, like `2027-01-15-my-title.md`.
2. Paste the text from `templates/new-blog-post.md`, write your post and choose **Commit changes**.

## Add a report

Do the same in the `_reports` folder. The name needs no date, like `budget-review-2027.md`. Start from `templates/new-report.md`.

## Add a download

1. For a large file, upload it to MEGA and copy its link. For a small one, upload it to the `files` folder.
2. In `_downloads`, create a file like `my-tool.md` from `templates/new-download.md`.
3. Paste the MEGA link, or the file's name, where the template shows. Put the same line in the tool's own file, so its building offers the download too.

## Swap a drawing for a real screenshot

Upload the picture to `assets/img`, then add `screenshot: /assets/img/your-picture.png` to that tool's file. Use sample data in the picture, never real staff records.

## What Google and shared links show

Each page works out its own title, description and picture. To choose them yourself, add any of these near the top of a page's file:

- `seo_title: "Up to about 60 letters"`
- `description: "One or two sentences, up to about 155 letters."`
- `share_image: /assets/img/your-picture.png` (1200 by 630 works best)

The list of pages for Google (`sitemap.xml`) updates by itself.

## The guide, Mithu

The parrot answers visitors in English and Hindi, only from what's on the site. It reads your tools, skills, CV, downloads and posts by itself, so it knows a new tool as soon as you add its file.

- **Hindi answers:** the lines that start with `hi` in a tool's file. Without them it answers with the English text.
- **Other names for a tool:** the `aka` line, for spellings visitors may use.
- **Anything else:** add a question and an answer in `_data/guide.yml`. The top of that file shows how.

## The contact page

It always shows your LinkedIn and GitHub. In `_config.yml`, one of these decides what its letter does:

- **`contact_form`:** the address a form service gives you. Letters are then sent from the page, and the service passes them to you.
- **`email`:** the visitor's own email app opens with the letter written. This email is public on the Contact page.
- **Both empty:** the letter is copied, and your LinkedIn opens so the visitor can paste it.

## Change your address, email or photo

Open `_config.yml`. Your web address, GitHub username, email, photo and LinkedIn link are all at the top.

## Hide something

Add the line `published: false` near the top of any post, report, download or tool, between the two `---` lines. It leaves the site completely. Change it to `true` to bring it back.

`draft: true` is different: the page stays visible and carries a "Draft" label.

**Everything in this repository can be read by anyone on GitHub, even when the site hides it.** Keep private names and private data out of it altogether.
