You are going to design a sign-up page directly inside Paper using the Paper MCP tools in this project: https://app.paper.design/file/01KKYXMY3NXV5P8ND9FQE05WPT.

Do not write any code files. Your only output should be changes made to the Paper canvas via the MCP tools.

---

## SETUP

First, use ⁠ find_placement ⁠ to find a good spot on the canvas, then use ⁠ create_artboard ⁠ to create a new artboard with these specs:
•⁠  Name: "Maná – Cadastro"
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

Use ⁠ write_html ⁠ to build the full sign-up page inside the artboard.

The page has two columns side by side, full height:

### LEFT COLUMN (640px wide)
•  Background: #100D0B
•  Padding: 80px
•  Vertically centered content
•  Contains:

1. App logo text: "maná" — font-family: "Lora", font size 28px, font weight 700, color #8A1A31, letter-spacing 4px, uppercase
2. Headline: "O alimento diário,\ncompartilhado em comunidade." — font-family: "Lora", font size 52px, font weight 700, color #F4EFE6, line-height 1.15
3. Subheadline below: "O aplicativo de devocional bíblico que transforma a leitura das Escrituras em uma experiência de comunhão com seus amigos." — font-family: "Geist", font size 18px, color #8C8276, line-height 1.6, max-width 420px
4. A decorative horizontal divider — 48px wide, 2px tall, color #8A1A31, margin-top 48px

### RIGHT COLUMN (800px wide)
•  Background: #1C1714
•  Display: flex, align-items: center, justify-content: center
•  Contains the Sign-Up Form Card (described below)

---

## SIGN-UP FORM CARD

Create a card container inside the right column:

Width: 480px
Background: #252019
Border-radius: 20px
Padding: 56px
Box-shadow: 0 32px 80px rgba(0,0,0,0.5)
Border: 1px solid #3A2E26

Inside the card, use write_html to add the following child components in order:
### 1. Card Header

• Title text: "Criar sua conta" — font-family: "Lora", font size 28px, font weight 700, color #F4EFE6
• Subtitle text: "Comece sua jornada devocional em poucos minutos." — font-family: "Geist", font size 15px, color #8C8276, margin-top 8px

### 2. Input Field — Full Name

• Label: "Nome completo" — font-family: "Geist", font size 13px, font weight 500, color #C5BDB0, margin-bottom 8px
• Input box:

• Width: 100%
• Height: 52px
• Background: #100D0B
• Border: 1.5px solid #3A2E26
• Border-radius: 10px
• Padding: 0 16px
• Placeholder text: "Maria Silva" — font-family: "Geist", color #4A3F38
• Font size: 15px
• Font-family: "Geist"
• Color: #F4EFE6
• On focus border color: #8A1A31

### 3. Input Field — Email

• Same styles as Full Name input
• Label: "Endereço de e-mail"
• Placeholder: "maria@exemplo.com"

### 4. Input Field — Password

• Same styles as Full Name input
• Label: "Senha"
• Placeholder: "Crie uma senha segura"
• Add a small lock icon (🔒) inside the input on the right side, color #4A3F38

### 5. Primary CTA Button

• Text: "Criar conta gratuita" — font-family: "Geist", font size 16px, font weight 700, letter-spacing 0.5px
• Width: 100%
• Height: 56px
• Background: linear-gradient(135deg, #8A1A31, #6B1226)
• Border-radius: 12px
• Color: #F4EFE6
Box-shadow: 0 8px 24px rgba(107, 18, 38, 0.35)
Margin-top: 8px

### 6. Divider with text

• A horizontal line with "ou continue com" text in the center
• Line color: #3A2E26
• Text: font-family: "Geist", font size 13px, color #4A3F38

### 7. Social Login Button — Google

• Width: 100%
• Height: 52px
• Background: transparent
• Border: 1.5px solid #3A2E26
• Border-radius: 12px
• Text: "Continuar com o Google" — font-family: "Geist", font size 15px, font weight 500, color #C5BDB0
Add Google "G" icon on the left side

### 8. Footer text

• Text: "Já tem uma conta? " + "Entrar"
• Font-family: "Geist", font size 14px
• Base color: #4A3F38
• "Entrar" color: #8A1A31, underlined
• Text-align: center
• Margin-top: 24px

---

## SPACING BETWEEN FORM ELEMENTS
•⁠  ⁠Gap between label + input groups: 20px
•⁠  ⁠Gap between password field and CTA button: 28px
•⁠  ⁠Gap between CTA button and divider: 24px
•⁠  ⁠Gap between divider and social button: 24px

---

## FINAL STEP
After creating everything, use ⁠ get_screenshot ⁠ on the artboard and show me the result.