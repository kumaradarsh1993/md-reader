// Diagnostic harness: render a sample using the SAME render function the app uses,
// then dump the HTML so we can see exactly what tags/classes/attributes are emitted.
// Run with:  cargo run --example inspect

use md_reader_lib::markdown;

fn main() {
    let sample = r#"# SAMPLE DOCUMENT

**Last updated: April 2026**

This is a sample document.

---

## SECTION 1: EXECUTIVE SUMMARY

Some text.

## SECTION 2: EDUCATION

- **First item** and text
- **Second item** and text

### Performance

Some text.

#### Sub-section heading

Some content.

## SECTION 4: A LONGER HEADING

Some text.
"#;

    let html = markdown::render(sample, true);
    println!("{}", html);
}
