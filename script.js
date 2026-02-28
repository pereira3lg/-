/**
 * LinkBio - Script Principal
 * Sistema de criação de links para bio
 */

document.addEventListener('DOMContentLoaded', function() {
    // Inicializar dados
    loadData();
    
    // Renderizar componentes
    renderProfile();
    renderLinks();
    renderSocialLinks();
    
    // Inicializar funcionalidades
    initEditorTabs();
    initImagePreview();
    initBgImageInput();
});

// ========================================
// Dados do Usuário (simulando armazenamento local)
// ========================================

let userData = {
    profile: {
        name: 'Seu Nome',
        bio: 'Sua bio aqui • Compartilhe seus links',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face'
    },
    links: [
        {
            id: 1,
            title: 'Meu Instagram',
            url: 'https://instagram.com',
            icon: 'fa-instagram',
            color: '#e4405f'
        },
        {
            id: 2,
            title: 'YouTube',
            url: 'https://youtube.com',
            icon: 'fa-youtube',
            color: '#ff0000'
        },
        {
            id: 3,
            title: 'Meu Blog',
            url: 'https://medium.com',
            icon: 'fa-blog',
            color: '#6366f1'
        },
        {
            id: 4,
            title: 'Agende uma Call',
            url: 'https://calendly.com',
            icon: 'fa-calendar',
            color: '#10b981'
        }
    ],
    social: {
        instagram: '',
        twitter: '',
        youtube: '',
        tiktok: '',
        linkedin: '',
        whatsapp: ''
    },
    appearance: {
        buttonColor: '#6366f1',
        buttonStyle: 'solid',
        backgroundType: 'gradient'
    }
};

// ========================================
// Funções de Armazenamento
// ========================================

function loadData() {
    const savedData = localStorage.getItem('linkbio_data');
    if (savedData) {
        userData = JSON.parse(savedData);
    }
    
    // Aplicar aparência salva
    applyAppearance();
}

function saveData() {
    localStorage.setItem('linkbio_data', JSON.stringify(userData));
}

// ========================================
// Renderização do Perfil
// ========================================

function renderProfile() {
    const displayName = document.getElementById('displayName');
    const displayBio = document.getElementById('displayBio');
    const profileImage = document.getElementById('profileImage');
    const inputName = document.getElementById('inputName');
    const inputBio = document.getElementById('inputBio');
    const inputImage = document.getElementById('inputImage');
    const imagePreview = document.getElementById('imagePreview');

    if (displayName) displayName.textContent = userData.profile.name;
    if (displayBio) displayBio.textContent = userData.profile.bio;
    if (profileImage) profileImage.src = userData.profile.image;
    if (inputName) inputName.value = userData.profile.name;
    if (inputBio) inputBio.value = userData.profile.bio;
    if (inputImage) inputImage.value = userData.profile.image;
    if (imagePreview) imagePreview.src = userData.profile.image;
}

function saveProfile() {
    const inputName = document.getElementById('inputName');
    const inputBio = document.getElementById('inputBio');
    const inputImage = document.getElementById('inputImage');

    userData.profile.name = inputName.value || 'Seu Nome';
    userData.profile.bio = inputBio.value || 'Sua bio aqui';
    userData.profile.image = inputImage.value || userData.profile.image;

    saveData();
    renderProfile();
    showToast('Perfil salvo com sucesso!');
}

// ========================================
// Renderização dos Links
// ========================================

function renderLinks() {
    const linksContainer = document.getElementById('linksContainer');
    const linksList = document.getElementById('linksList');

    if (linksContainer) {
        linksContainer.innerHTML = '';
        
        userData.links.forEach(link => {
            const linkElement = createLinkElement(link);
            linksContainer.appendChild(linkElement);
        });
    }

    if (linksList) {
        linksList.innerHTML = '';
        
        userData.links.forEach(link => {
            const linkEditElement = createLinkEditElement(link);
            linksList.appendChild(linkEditElement);
        });
    }
}

function createLinkElement(link) {
    const button = document.createElement('a');
    button.href = link.url;
    button.target = '_blank';
    button.className = `link-btn ${userData.appearance.buttonStyle}`;
    button.style.setProperty('--button-color', link.color || userData.appearance.buttonColor);
    
    // Se não tiver cor específica, usa a cor configurada
    if (!link.color) {
        button.style.background = userData.appearance.buttonColor;
    } else {
        button.style.background = link.color;
    }

    button.innerHTML = `
        <i class="fa-brands ${getIconClass(link.icon)}"></i>
        <span>${link.title}</span>
        <div class="link-actions">
            <button class="link-action-btn" onclick="editLink(${link.id}); return false;" title="Editar">
                <i class="fa-solid fa-pen"></i>
            </button>
            <button class="link-action-btn delete" onclick="deleteLink(${link.id}); return false;" title="Excluir">
                <i class="fa-solid fa-trash"></i>
            </button>
        </div>
    `;

    return button;
}

function createLinkEditElement(link) {
    const item = document.createElement('div');
    item.className = 'link-edit-item';
    item.innerHTML = `
        <div class="link-edit-icon" style="background: ${link.color || userData.appearance.buttonColor}">
            <i class="fa-brands ${getIconClass(link.icon)}"></i>
        </div>
        <div class="link-edit-info">
            <div class="link-edit-title">${link.title}</div>
            <div class="link-edit-url">${link.url}</div>
        </div>
        <div class="link-edit-actions">
            <button class="link-edit-btn" onclick="editLink(${link.id})" title="Editar">
                <i class="fa-solid fa-pen"></i>
            </button>
            <button class="link-edit-btn delete" onclick="deleteLink(${link.id})" title="Excluir">
                <i class="fa-solid fa-trash"></i>
            </button>
        </div>
    `;

    return item;
}

function getIconClass(iconName) {
    const iconMap = {
        'fa-link': 'fa-solid fa-link',
        'fa-instagram': 'fa-brands fa-instagram',
        'fa-youtube': 'fa-brands fa-youtube',
        'fa-tiktok': 'fa-brands fa-tiktok',
        'fa-twitter': 'fa-brands fa-x-twitter',
        'fa-facebook': 'fa-brands fa-facebook',
        'fa-whatsapp': 'fa-brands fa-whatsapp',
        'fa-envelope': 'fa-regular fa-envelope',
        'fa-store': 'fa-solid fa-store',
        'fa-blog': 'fa-solid fa-blog',
        'fa-podcast': 'fa-solid fa-podcast',
        'fa-calendar': 'fa-regular fa-calendar'
    };

    return iconMap[iconName] || 'fa-solid fa-link';
}

function addLink() {
    const titleInput = document.getElementById('linkTitle');
    const urlInput = document.getElementById('linkUrl');
    const iconSelect = document.getElementById('linkIcon');
    const colorInput = document.getElementById('linkColor');

    const title = titleInput.value.trim();
    const url = urlInput.value.trim();
    const icon = iconSelect.value;
    const color = colorInput.value;

    if (!title || !url) {
        showToast('Preencha o título e a URL do link!');
        return;
    }

    const newLink = {
        id: Date.now(),
        title: title,
        url: url,
        icon: icon,
        color: color
    };

    userData.links.push(newLink);
    saveData();
    renderLinks();

    // Limpar campos
    titleInput.value = '';
    urlInput.value = '';
    iconSelect.value = 'fa-link';
    colorInput.value = '#6366f1';

    showToast('Link adicionado com sucesso!');
}

function editLink(id) {
    const link = userData.links.find(l => l.id === id);
    if (!link) return;

    // Preencher o formulário com os dados do link
    document.getElementById('linkTitle').value = link.title;
    document.getElementById('linkUrl').value = link.url;
    document.getElementById('linkIcon').value = link.icon;
    document.getElementById('linkColor').value = link.color || userData.appearance.buttonColor;

    // Remover o link antigo e adicionar o novo após edição
    deleteLink(id, false);

    // Mudar o botão para "Atualizar"
    const addBtn = document.querySelector('.add-link-btn');
    addBtn.innerHTML = '<i class="fa-solid fa-check"></i> Atualizar Link';
    addBtn.onclick = function() {
        addLink();
        addBtn.innerHTML = '<i class="fa-solid fa-plus"></i> Adicionar Link';
        addBtn.onclick = addLink;
    };

    showToast('Editando link...');
}

function deleteLink(id, showMessage = true) {
    userData.links = userData.links.filter(link => link.id !== id);
    saveData();
    renderLinks();
    
    if (showMessage) {
        showToast('Link excluído!');
    }
}

// ========================================
// Redes Sociais
// ========================================

function renderSocialLinks() {
    const socialLinks = document.getElementById('socialLinks');
    const socialInputs = document.querySelectorAll('.social-edit-item input');

    if (socialLinks) {
        // Limpar links existentes
        socialLinks.innerHTML = '';

        Object.keys(userData.social).forEach(platform => {
            const url = userData.social[platform];
            if (url) {
                const link = document.createElement('a');
                link.href = url;
                link.target = '_blank';
                link.className = 'social-icon';
                link.dataset.platform = platform;
                
                const iconClass = getSocialIconClass(platform);
                link.innerHTML = `<i class="${iconClass}"></i>`;
                
                socialLinks.appendChild(link);
            }
        });
    }

    if (socialInputs) {
        socialInputs.forEach(input => {
            const platform = input.dataset.social;
            input.value = userData.social[platform] || '';
        });
    }
}

function getSocialIconClass(platform) {
    const icons = {
        instagram: 'fa-brands fa-instagram',
        twitter: 'fa-brands fa-x-twitter',
        youtube: 'fa-brands fa-youtube',
        tiktok: 'fa-brands fa-tiktok',
        linkedin: 'fa-brands fa-linkedin-in',
        whatsapp: 'fa-brands fa-whatsapp'
    };

    return icons[platform] || 'fa-solid fa-share-nodes';
}

function saveSocial() {
    const socialInputs = document.querySelectorAll('.social-edit-item input');
    
    socialInputs.forEach(input => {
        const platform = input.dataset.social;
        userData.social[platform] = input.value.trim();
    });

    saveData();
    renderSocialLinks();
    showToast('Redes sociais salvas!');
}

// ========================================
// Aparência
// ========================================

function applyAppearance() {
    const { buttonColor, buttonStyle, backgroundType } = userData.appearance;
    
    // Aplicar cor do botão
    document.documentElement.style.setProperty('--button-color', buttonColor);
    document.getElementById('linkColor').value = buttonColor;
    document.getElementById('customButtonColor').value = buttonColor;

    // Aplicar estilo do botão
    document.documentElement.style.setProperty('--button-style', buttonStyle);
    
    // Atualizar visual dos botões de estilo
    document.querySelectorAll('.style-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.style === buttonStyle);
    });

    // Aplicar background
    document.body.classList.remove('bg-gradient', 'bg-solid', 'bg-image');
    document.body.classList.add(`bg-${backgroundType}`);

    // Atualizar visual dos botões de background
    document.querySelectorAll('.bg-preset').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.bg === backgroundType);
    });
}

function setButtonColor(color) {
    document.getElementById('linkColor').value = color;
    document.getElementById('customButtonColor').value = color;
    document.documentElement.style.setProperty('--button-color', color);
    userData.appearance.buttonColor = color;
}

function setButtonStyle(style) {
    document.querySelectorAll('.style-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.style === style);
    });
    userData.appearance.buttonStyle = style;
}

function setBackground(type) {
    document.body.classList.remove('bg-gradient', 'bg-solid', 'bg-image');
    document.body.classList.add(`bg-${type}`);
    
    document.querySelectorAll('.bg-preset').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.bg === type);
    });
    
    userData.appearance.backgroundType = type;

    // Mostrar input de URL se for imagem
    const urlGroup = document.getElementById('bgImageUrlGroup');
    if (type === 'image') {
        urlGroup.style.display = 'block';
    } else {
        urlGroup.style.display = 'none';
    }
}

function applyBgImage() {
    const url = document.getElementById('bgImageUrl').value;
    if (url) {
        document.body.style.setProperty('--bg-image', `url('${url}')`);
    }
}

function saveAppearance() {
    saveData();
    renderLinks();
    showToast('Aparência salva!');
}

// ========================================
// Editor
// ========================================

function openEditor() {
    const editor = document.getElementById('editorPanel');
    editor.classList.add('active');
}

function closeEditor() {
    const editor = document.getElementById('editorPanel');
    editor.classList.remove('active');
}

function initEditorTabs() {
    const tabs = document.querySelectorAll('.editor-tab');
    const contents = document.querySelectorAll('.editor-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetTab = this.dataset.tab;

            // Remover active de todas as abas
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));

            // Ativar aba clicada
            this.classList.add('active');
            document.getElementById(`${targetTab}-tab`).classList.add('active');
        });
    });
}

// ========================================
// Preview de Imagem
// ========================================

function initImagePreview() {
    const inputImage = document.getElementById('inputImage');
    const imagePreview = document.getElementById('imagePreview');

    if (inputImage && imagePreview) {
        inputImage.addEventListener('input', function() {
            if (this.value) {
                imagePreview.src = this.value;
            }
        });
    }
}

function initBgImageInput() {
    const bgImageUrl = document.getElementById('bgImageUrl');
    
    if (bgImageUrl) {
        bgImageUrl.addEventListener('input', function() {
            if (this.value && userData.appearance.backgroundType === 'image') {
                const preview = document.querySelector('.bg-preview.image');
                preview.style.background = `linear-gradient(135deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.6) 100%), url('${this.value}')`;
                preview.style.backgroundSize = 'cover';
            }
        });
    }
}

// ========================================
// Notificações Toast
// ========================================

function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    toastMessage.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ========================================
// Funções Globais (para onclick no HTML)
// ========================================

window.openEditor = openEditor;
window.closeEditor = closeEditor;
window.saveProfile = saveProfile;
window.addLink = addLink;
window.editLink = editLink;
window.deleteLink = deleteLink;
window.saveSocial = saveSocial;
window.setButtonColor = setButtonColor;
window.setButtonStyle = setButtonStyle;
window.setBackground = setBackground;
window.applyBgImage = applyBgImage;
window.saveAppearance = saveAppearance;
