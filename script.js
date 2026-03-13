const tools = [
    {
        name: "Runway ML",
        description: "Advanced AI tools for creators. Generate videos from text, images, or video clips with Gen-2.",
        categories: ["Text to Video", "Image to Video"],
        url: "https://runwayml.com/"
    },
    {
        name: "Pika Labs",
        description: "Idea-to-video platform that sets your creativity in motion. Easy to use text-to-video and image-to-video.",
        categories: ["Text to Video", "Animation Tools"],
        url: "https://pika.art/"
    },
    {
        name: "Kaiber AI",
        description: "AI creative lab made by and for artists. Generate videos with distinct artistic styles.",
        categories: ["Animation Tools", "Image to Video"],
        url: "https://kaiber.ai/"
    },
    {
        name: "Luma Dream Machine",
        description: "High quality, highly realistic AI video generation model available to everyone.",
        categories: ["Text to Video", "Image to Video"],
        url: "https://lumalabs.ai/dream-machine"
    },
    {
        name: "Synthesia",
        description: "Create professional AI videos from text in 130+ languages. Features realistic AI avatars.",
        categories: ["AI Avatars"],
        url: "https://www.synthesia.io/"
    },
    {
        name: "HeyGen",
        description: "AI video generation platform for producing engaging business videos with generative AI avatars.",
        categories: ["AI Avatars"],
        url: "https://www.heygen.com/"
    },
    {
        name: "Stable Video Diffusion",
        description: "Open-source generative video models by Stability AI based on the image model.",
        categories: ["Image to Video"],
        url: "https://stability.ai/"
    },
    {
        name: "PixVerse AI",
        description: "Powerful AI video generation tool that turns multi-modal inputs into stunning videos.",
        categories: ["Text to Video"],
        url: "https://pixverse.ai/"
    }
];

document.addEventListener("DOMContentLoaded", () => {
    // Hide loader
    setTimeout(() => {
        const loader = document.getElementById("loader");
        loader.style.opacity = "0";
        setTimeout(() => {
            loader.style.display = "none";
        }, 500);
    }, 1000);

    const grid = document.getElementById("tools-grid");
    const searchInput = document.getElementById("search-input");
    const filterBtns = document.querySelectorAll(".filter-btn");

    function renderTools(toolsToRender) {
        grid.innerHTML = "";
        
        if (toolsToRender.length === 0) {
            grid.innerHTML = `<div class="col-12 text-center text-muted"><p>No tools found matching your criteria.</p></div>`;
            return;
        }

        toolsToRender.forEach((tool, index) => {
            const delay = (index % 3) * 0.1;
            const categoryTags = tool.categories.map(c => `<span class="tool-category me-2">${c}</span>`).join("");
            
            const cardHtml = `
                <div class="col-md-6 col-lg-4 mb-4" style="animation: fadeIn 0.5s ease forwards ${delay}s; opacity: 0;">
                    <div class="glass-card tilt-card h-100 d-flex flex-column">
                        <div class="mb-2">${categoryTags}</div>
                        <h3 class="tool-title">${tool.name}</h3>
                        <p class="tool-desc flex-grow-1">${tool.description}</p>
                        <div class="mt-auto pt-3">
                            <a href="${tool.url}" target="_blank" class="btn-open">Open Tool <i class="bi bi-box-arrow-up-right ms-1"></i></a>
                        </div>
                    </div>
                </div>
            `;
            grid.insertAdjacentHTML('beforeend', cardHtml);
        });

        // Re-attach tilt effect listener for new cards
        attachTiltEffect();
    }

    // Initial render
    renderTools(tools);

    // Search functionality
    searchInput.addEventListener("input", (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = tools.filter(t => 
            t.name.toLowerCase().includes(term) || 
            t.description.toLowerCase().includes(term) ||
            t.categories.some(c => c.toLowerCase().includes(term))
        );
        renderTools(filtered);
        
        // Reset filters when searching
        filterBtns.forEach(btn => btn.classList.remove("active"));
        document.querySelector('[data-filter="All"]').classList.add("active");
    });

    // Filter functionality
    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            // Update active state
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filter = btn.getAttribute("data-filter");
            
            // Clear search when filtering
            searchInput.value = "";

            if (filter === "All") {
                renderTools(tools);
            } else {
                const filtered = tools.filter(t => t.categories.includes(filter));
                renderTools(filtered);
            }
        });
    });

    // Subtly tilt cards on hover
    function attachTiltEffect() {
        const tiltCards = document.querySelectorAll(".tilt-card");
        
        tiltCards.forEach(card => {
            card.addEventListener("mousemove", (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = ((y - centerY) / centerY) * -5;
                const rotateY = ((x - centerX) / centerX) * 5;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
            });
            
            card.addEventListener("mouseleave", () => {
                card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) translateY(0)`;
            });
        });
    }
});
