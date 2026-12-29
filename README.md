# eslint-plugin-no-smart-quotes

Prevent the use of curly quote/apostrophe characters

**Fixable:** This rule is automatically fixable using the `--fix` flag on the command line.

## Installation

You'll first need to install [ESLint](http://eslint.org):

```sh
npm i -D eslint
```

Next, install `eslint-plugin-no-smart-quotes`:

```sh
npm i -D eslint-plugin-no-smart-quotes
```

**Note:** If you installed ESLint globally (using the `-g` flag) then you must also install `eslint-plugin-no-smart-quotes` globally.

## Usage

Add `no-smart-quotes` to the plugins section of your `.eslintrc` configuration file. You can omit the `eslint-plugin-` prefix:

```json
{
    "plugins": [
        "no-smart-quotes"
    ]
}
```


Then configure the rules you want to use under the rules section.

```json
{
    "rules": {
        "no-smart-quotes/no-smart-quotes": "error"
    }
}
```

### Vue single-file components

If you already use [vue-eslint-parser](https://github.com/vuejs/vue-eslint-parser)
for `.vue` files, enable the rule in that configuration. It checks both
`<script>` and `<template>`, including text, attributes and expressions such
as `{{ t('It’s ready') }}`. The parser is only needed for Vue files.

For example, install `vue-eslint-parser` as a development dependency and add
this entry to your ESLint flat config:

```js
// eslint.config.cjs
module.exports = [{
    files: ["**/*.vue"],
    languageOptions: { parser: require("vue-eslint-parser") },
    plugins: { "no-smart-quotes": require("eslint-plugin-no-smart-quotes") },
    rules: { "no-smart-quotes/no-smart-quotes": "error" },
}];
```

For TypeScript, keep `vue-eslint-parser` as the outer parser and set
`languageOptions.parserOptions.parser` to your TypeScript parser.
