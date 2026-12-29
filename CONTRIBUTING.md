# Join in

## Add your language

All you need is a free GitHub account.

1. Open [en.json](translations/en.json) and copy all of it with the **Copy raw file** button.
2. In the folder [translations](translations), choose **Add file > Create new file** and paste. If GitHub asks you to fork the project, say yes: that's your own copy to work in.
3. Name it after your language: `de.json`, `fr.json`, `pt-BR.json`.
4. Translate the texts on the right, starting with the name of your language in the second line. Leave the names on the left alone. Words in curly brackets, like `{sunrise}`, stay as they are: the card puts a value there.
5. Choose **Commit changes**, then **Propose changes** and **Create pull request**.

```
"detail_night": "Sunrise at {sunrise}",
"detail_night": "Sonnenaufgang um {sunrise}",
```

**Short on time?** Start with `cards`, their names, and `texts`, what you see on them. The second half, `editor`, is for the settings. Whatever is missing shows in English.

GitHub then checks your file. If something is off, it marks the line and says what to do. For your first pull request this waits for one click from the project.

## Better words for a language that's already there

Open its file in [translations](translations), click the pencil, change the text and propose the change.

## Change a card

[Development](docs/development.md) shows how the cards are made. Keep a pull request to one thing, and add a picture when it looks different. Say what's new under "Next" in the [changelog](CHANGELOG.md).

## Something doesn't work?

Open an [issue](https://github.com/LeonardoGandini/ha-out-in-the-elements/issues) with a picture and the YAML of your card.
