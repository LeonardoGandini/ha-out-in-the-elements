# One font for all cards

[Back to the main page](../README.md)

The cards use the font of your Home Assistant theme. Change it there, and they follow.

## A font only for these cards

Add one line to your theme:

```yaml
frontend:
  themes:
    My theme:
      elements-font: "DM Sans, Roboto, sans-serif"
```

Then run the action **Reload themes** in the developer tools, and choose the theme in your profile. The names after the first are used while it loads, or if it's missing.

## Where the font comes from

A font on your device works right away. For one from the web, for example from Google Fonts, Home Assistant has to load it first:

1. Pick a font on [fonts.google.com](https://fonts.google.com) with the weights 400 and 500, the two that the cards use. Landscape and Dial have big thin numbers: add 300 for them.
2. Copy the address in its embed code, the one that starts with `https://fonts.googleapis.com/css2`.
3. In Home Assistant: **Settings > Dashboards > three-dot menu > Resources > Add resource**, paste the address and choose **Stylesheet**.
4. Reload your browser.

You can try any Google font in the [playground](development.md) first: write its name next to the language.
