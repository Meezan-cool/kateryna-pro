document.addEventListener("DOMContentLoaded", () => {

    document.querySelectorAll("[data-component]").forEach(el => {
        const componentName = el.getAttribute("data-component");
        loadComponent(componentName, el);
    });

});

function loadComponent(name, targetElement) {
    fetch(`./components/${name}.html`)
        .then(res => res.text())
        .then(html => {
            targetElement.innerHTML = html;

            lucide.createIcons();

            const scriptPath = `./scripts/${name}.js`;

            fetch(scriptPath)
                .then(res => {
                    if (res.ok) {
                        const script = document.createElement("script");
                        script.src = scriptPath;
                        document.body.appendChild(script);
                    }
                });
        })
        .catch(err => console.error(`Error loading component: ${name}`, err));
}
