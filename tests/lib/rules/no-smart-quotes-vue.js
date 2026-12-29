"use strict";

const { RuleTester } = require("eslint");
const rule = require("../../../lib/rules/no-smart-quotes");

const vueTester = new RuleTester({
    languageOptions: {
        parser: require("vue-eslint-parser"),
    },
});

const message = "Strings must use straight quotes.";

vueTester.run("no-smart-quotes (Vue)", rule, {
    valid: [{
        filename: "App.vue",
        code: `<template><p title="It's fine">{{ t("It's fine") }}</p></template>`,
    }, {
        filename: "App.vue",
        code: `<template><!-- “comment” -->{{ /[‘’]/.test(value) }}</template>
<style>p::before { content: "“"; }</style>`,
    }],
    invalid: [{
        filename: "App.vue",
        code: `<script lang="ts" setup>
const string = "It’s a smart apostrophe!";
</script>
<template><div>{{ t('It’s a smart apostrophe!') }}</div></template>`,
        output: `<script lang="ts" setup>
const string = "It's a smart apostrophe!";
</script>
<template><div>{{ t('It\\'s a smart apostrophe!') }}</div></template>`,
        errors: [{ message, line: 2 }, { message, line: 4 }],
    }, {
        filename: "App.vue",
        code: `<template><p>“A &amp; B” {{ t('It’s &amp; more') }}</p></template>`,
        output: `<template><p>"A &amp; B" {{ t('It\\'s &amp; more') }}</p></template>`,
        errors: [{ message }, { message }],
    }, {
        filename: "App.vue",
        code: `<template><p title="“A &amp; B”" :label="t('It’s “ok”')"></p></template>`,
        output: `<template><p title="&quot;A &amp; B&quot;" :label="t('It\\'s &quot;ok&quot;')"></p></template>`,
        errors: [{ message }, { message }],
    }, {
        filename: "App.vue",
        code: "<template><p :title='`It’s ${name}`'>{{ `“Hi” ${name}` }}</p></template>",
        output: "<template><p :title='`It&#39;s ${name}`'>{{ `\"Hi\" ${name}` }}</p></template>",
        errors: [{ message }, { message }],
    }, {
        filename: "App.vue",
        code: `<template><p title=a’b :label="&quot;“ok”&quot;">{{ 'It\\’s fine' }}</p></template>`,
        output: `<template><p title=a&#39;b :label="&quot;\\&quot;ok\\&quot;&quot;">{{ 'It\\'s fine' }}</p></template>`,
        errors: [{ message }, { message }, { message }],
    }, {
        filename: "App.vue",
        code: `<script>const string = "It’s a script";</script>`,
        output: `<script>const string = "It's a script";</script>`,
        errors: [{ message }],
    }],
});
