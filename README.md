# 🛠️ Static Site Generator (SSG) with Node.js + ES Modules

This project is a **handcrafted static site generator (SSG)** built with **pure Node.js** using **ES Modules** and no external libraries. It takes `.json` content files and converts them into fully structured HTML pages using individual templates and a shared base layout (head, header, footer).

---

## 📁 Project Basic Structure

```text
mi-ssg/
├── base/                    # Shared components and metadata
│   ├── base.js              # Renders full HTML pages using base.json
│   └── base.json            # Head, navigation, footer data
│
├── content/                 # Page-specific content in JSON format
│   ├── index.json           # Home page content
│   ├── about.json           # About page content
│   └── contact.json         # Contact page content
│
├── templates/               # Layouts for rendering page bodies
│   ├── layout-home.js       # Template for home page
│   ├── layout-about.js      # Template for about page
│   └── layout-contact.js    # Template for contact page
│
├── dist/                    # Output folder for generated HTML
│   ├── index.html
│   ├── about.html
│   └── contact.html
│
├── build.js                 # Entry point to run the generator
└── package.json             # Project metadata and module config
```

## Download and Set 

- Run command to download and set the ssg:
```sh
<!-- TODO sustitute for the real github link -->
git clone https://github.com/your-user/mi-ssg
cd vanilla_ssg
npm install
```

## Execute SSG

- Run command to execute ssg;
```sh
npm start
```

## Add Assets

- Copy Assets dir to dist dir
```sh
# TODO: Add script command
```



