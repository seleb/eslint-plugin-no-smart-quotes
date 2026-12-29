/**
 * @fileoverview Prevent the use of curly quote/apostrophe characters
 * @author Sean S. LeBlanc
 */
"use strict";

const matchAll = require("string.prototype.matchall")

//------------------------------------------------------------------------------
// Rule Definition
//------------------------------------------------------------------------------

module.exports = {
    meta: {
        type: "problem",
        docs: {
            description: "Prevent the use of curly quote/apostrophe characters",
            url: "https://github.com/seleb/eslint-plugin-no-smart-quotes",
        },
        schema: false,
        fixable: "code",
    },

    create(context) {
        const sourceCode = context.sourceCode || context.getSourceCode();

        let SMART_QUOTES_REGEX = /[“”‘’]/g;
        let REPLACEMENTS = {
            '“': '"',
            '”': '"',
            '‘': "'",
            '’': "'",
        };

        //----------------------------------------------------------------------
        // Helpers
        //----------------------------------------------------------------------
        function getVueAttributeQuote(node) {
            // A directive can contain a JS string nested inside an HTML attribute.
            for (let current = node; current.parent; current = current.parent) {
                if (current.parent.type === "VAttribute" && current.parent.value === current) {
                    const quote = sourceCode.text[current.range[0]];
                    return quote === '"' || quote === "'" ? quote : "";
                }
            }
        }

        function handle(node) {
            if (typeof node.value !== "string" && node.type !== "TemplateElement") {
                return;
            }

            // Vue may decode HTML entities in both node.value and node.raw.
            const original = sourceCode.getText(node);
            const matches = Array.from(matchAll(original, SMART_QUOTES_REGEX));

            if (matches.length === 0) {
                return;
            }

            context.report({
                node,
                message: "Strings must use straight quotes.",
                fix(fixer) {
                    const jsxAttribute = node.parent && node.parent.type === "JSXAttribute";
                    const stringQuoteType = node.type === "Literal" && !jsxAttribute
                        ? (node.raw || original).charAt(0)
                        : null;
                    const attributeQuote = jsxAttribute ? original.charAt(0) : getVueAttributeQuote(node);

                    let fixed = "";
                    let matchIndex = 0;
                    let escaped = false;

                    for (let index = 0; index < original.length; index++) {
                        let char = original.charAt(index);
                        const match = matches[matchIndex];

                        if (match && index === match.index) {
                            matchIndex++;

                            const replacement = REPLACEMENTS[match[0]];
                            char = replacement;
                            // Unquoted HTML attributes cannot contain either quote.
                            if (attributeQuote === replacement || attributeQuote === "") {
                                char = replacement === '"' ? "&quot;" : "&#39;";
                            }
                            if (replacement === stringQuoteType && !escaped) {
                                char = '\\' + char;
                            }
                        }

                        escaped = char === '\\' && !escaped;
                        fixed += char;
                    }

                    return [
                        fixer.replaceText(node, fixed),
                    ];
                },
            });
        }

        //----------------------------------------------------------------------
        // Public
        //----------------------------------------------------------------------
        const base = {
            JSXText: handle,
            Literal: handle,
            TemplateElement: handle,
        };

        const parserServices = sourceCode.parserServices || context.parserServices;
        if (parserServices && typeof parserServices.defineTemplateBodyVisitor === "function") {
            return parserServices.defineTemplateBodyVisitor({
                VText: handle,
                VLiteral: handle,
                ...base,
            }, base);
        }

        return base;
    },
};
