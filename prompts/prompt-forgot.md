You are going to design a "Forgot Password" page directly inside Paper using the Paper MCP tools in this project: https://app.paper.design/file/01KKYXMY3NXV5P8ND9FQE05WPT.

Do not write any code files. Your only output should be changes made to the Paper canvas via the MCP tools.

---

## SETUP

First, use ⁠ find_placement ⁠ to find a good spot on the canvas, then use ⁠ create_artboard ⁠ to create a new artboard with these specs:
•⁠  Name: "Maná – Recuperar Senha"
•⁠  Width: 1440px
•⁠  Height: 900px
•⁠  Background color: #100D0B (very dark warm brown)

Before building anything, use ⁠ get_font_family_info ⁠ to verify that "Lora" and "Geist" are available. If either is missing, use the closest available alternative and let me know.

---

## TYPOGRAPHY SYSTEM

Apply this font system consistently across the entire design:

•⁠  ⁠*Titles, headlines, and display text* → font-family: "Lora", serif — use for any text that is a heading or prominent label
•⁠  ⁠*Body text, labels, placeholders, buttons, captions* → font-family: "Geist", sans-serif — use for everything else

---

## PAGE LAYOUT

Use ⁠ write_html ⁠ to build the full page inside the artboard.

The page has two columns side by side, full height:

### LEFT COLUMN (640px wide)
•  Background: #100D0B
•  Padding: 80px
•  Vertically centered content
•  Contains:

1. App logo text: "maná" — font-family: "Lora", font size 28px, font weight 700, color #8A1A31, letter-spacing 4px, uppercase
2. Headline: "Bem-vindo\nde volta." — font-family: "Lora", font size 52px, font weight 700, color #F4EFE6, line-height 1.15
3. Subheadline below: "Continue sua jornada devocional e reencontre sua comunidade na Palavra." — font-family: "Geist", font size 18px, color #8C8276, line-height 1.6, max-width 420px
4. A decorative horizontal divider — 48px wide, 2px tall, color #8A1A31, margin-top 48px

### RIGHT COLUMN (800px wide)

• Background: #1C1714
• Display: flex, align-items: center, justify-content: center
• Contains the Recovery Form Card (described below)

---

### RECOVERY FORM CARD

Create a card container inside the right column:

• Width: 480px
• Background: #252019
• Border-radius: 20px
• Padding: 56px
• Box-shadow: 0 32px 80px rgba(0,0,0,0.5)
• Border: 1px solid #3A2E26

Inside the card, use write_html to add the following child components in order:

### 1. Card Header
• Title text: "Recuperar senha" — font-family: "Lora", font size 28px, font weight 700, color #F4EFE6
• Subtitle text: "Insira o e-mail associado à sua conta para receber um código de recuperação." — font-family: "Geist", font size 15px, color #8C8276, margin-top 8px, line-height 1.5

### 2. Input Field — Email
• Label: "Endereço de e-mail" — font-family: "Geist", font size 13px, font weight 500, color #C5BDB0, margin-bottom 8px
• Input box:
• Width: 100%
• Height: 52px
• Background: #100D0B
• Border: 1.5px solid #3A2E26
• Border-radius: 10px
• Padding: 0 16px
• Placeholder text: "maria@exemplo.com" — font-family: "Geist", color #4A3F38
• Font size: 15px
• Font-family: "Geist"
• Color: #F4EFE6
• On focus border color: #8A1A31

### 3. Primary CTA Button
• Text: "Enviar código de recuperação" — font-family: "Geist", font size 16px, font weight 700, letter-spacing 0.5px
• Width: 100%
• Height: 56px
• Background: linear-gradient(135deg, #8A1A31, #6B1226)
• Border-radius: 12px
• Color: #F4EFE6
• Box-shadow: 0 8px 24px rgba(107, 18, 38, 0.35)
• Margin-top: 24px

### 4. Secondary Action Button — Back to Login
• Text: "Voltar para o login" — font-family: "Geist", font size 15px, font weight 500, color #C5BDB0
• Width: 100%
• Height: 52px
• Background: transparent
• Border: 1.5px solid #3A2E26
• Border-radius: 12px
• Margin-top: 16px
• Text-align: center
• Display: flex
• Align-items: center
• Justify-content: center

### 5. Footer text
• Text: "Não tem uma conta? " + "Criar conta"
• Font-family: "Geist", font size 14px
• Base color: #4A3F38
• "Criar conta" color: #8A1A31, underlined
• Text-align: center
• Margin-top: 24px


---

## SPACING BETWEEN FORM ELEMENTS
• Gap between subtitle and email input group: 32px
• Gap between email field and CTA button: 24px
• Gap between CTA button and Back to Login button: 16px
• Gap between Back to Login button and footer text: 32px

---

## FINAL STEP
After creating everything, use ⁠ get_screenshot ⁠ on the artboard and show me the result.