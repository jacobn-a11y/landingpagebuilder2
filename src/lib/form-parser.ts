import * as cheerio from "cheerio";
import { v4 as uuid } from "uuid";
import type { DetectedForm, FormField } from "./types";

export function detectForms(
  html: string,
  sourceFile: string
): DetectedForm[] {
  const $ = cheerio.load(html);
  const forms: DetectedForm[] = [];

  $("form").each((index, el) => {
    const $form = $(el);
    const fields: FormField[] = [];

    // Process input elements
    $form.find("input").each((_, inp) => {
      const $inp = $(inp);
      const type = ($inp.attr("type") || "text").toLowerCase();
      if (type === "submit" || type === "hidden" || type === "button") return;

      const name = $inp.attr("name") || $inp.attr("id") || `field_${fields.length}`;
      const label = findLabel($, $inp, name);

      fields.push({
        name,
        type: mapInputType(type),
        label,
        required: $inp.attr("required") !== undefined,
        placeholder: $inp.attr("placeholder") || undefined,
      });
    });

    // Process textarea elements
    $form.find("textarea").each((_, ta) => {
      const $ta = $(ta);
      const name = $ta.attr("name") || $ta.attr("id") || `textarea_${fields.length}`;
      fields.push({
        name,
        type: "textarea",
        label: findLabel($, $ta, name),
        required: $ta.attr("required") !== undefined,
        placeholder: $ta.attr("placeholder") || undefined,
      });
    });

    // Process select elements
    $form.find("select").each((_, sel) => {
      const $sel = $(sel);
      const name = $sel.attr("name") || $sel.attr("id") || `select_${fields.length}`;
      const options: string[] = [];
      $sel.find("option").each((_, opt) => {
        const val = $(opt).attr("value") || $(opt).text().trim();
        if (val) options.push(val);
      });
      fields.push({
        name,
        type: "select",
        label: findLabel($, $sel, name),
        required: $sel.attr("required") !== undefined,
        options,
      });
    });

    if (fields.length > 0) {
      forms.push({
        id: uuid(),
        sourceFile,
        formIndex: index,
        action: $form.attr("action") || null,
        method: ($form.attr("method") || "POST").toUpperCase(),
        fields,
      });
    }
  });

  return forms;
}

function findLabel(
  $: cheerio.CheerioAPI,
  $el: cheerio.Cheerio<any>,
  name: string
): string | null {
  // Check for associated label via "for" attribute
  const id = $el.attr("id");
  if (id) {
    const label = $(`label[for="${id}"]`).first().text().trim();
    if (label) return label;
  }

  // Check for wrapping label
  const parentLabel = $el.closest("label").text().trim();
  if (parentLabel) {
    // Remove the input's own text content to get just the label
    const inputText = $el.text().trim();
    const cleanLabel = parentLabel.replace(inputText, "").trim();
    if (cleanLabel) return cleanLabel;
  }

  // Check aria-label
  const ariaLabel = $el.attr("aria-label");
  if (ariaLabel) return ariaLabel;

  // Check placeholder as fallback
  const placeholder = $el.attr("placeholder");
  if (placeholder) return placeholder;

  // Use name as last resort
  return humanizeName(name);
}

function humanizeName(name: string): string {
  return name
    .replace(/[_-]/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function mapInputType(htmlType: string): string {
  const typeMap: Record<string, string> = {
    text: "text",
    email: "email",
    tel: "phone",
    number: "number",
    url: "url",
    password: "password",
    date: "date",
    datetime: "datetime",
    "datetime-local": "datetime",
    time: "time",
    checkbox: "checkbox",
    radio: "radio",
    file: "file",
    color: "color",
    range: "range",
    search: "text",
  };
  return typeMap[htmlType] || "text";
}
