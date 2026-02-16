const CATEGORIES = [
    { id: 'nourriture', name: 'Nourriture', icon: '🍎' },
    { id: 'cuisine', name: 'Cuisine', icon: '🍳' },
    { id: 'salle-de-bain', name: 'Salle de bain/toilette', icon: '🧼' },
    { id: 'maison', name: 'Maison', icon: '🏠' }
];

const state = {
    view: 'dashboard',
    stores: JSON.parse(localStorage.getItem('omni_stores')) || [],
    products: JSON.parse(localStorage.getItem('omni_products')) || [],
    prices: JSON.parse(localStorage.getItem('omni_prices')) || [],
    shoppingList: JSON.parse(localStorage.getItem('omni_shopping')) || [],
    collapsedCategories: JSON.parse(localStorage.getItem('omni_collapsed')) || [],
    activeStoreId: null,
    activeProductId: null
};

// --- Utils ---
const saveState = () => {
    localStorage.setItem('omni_stores', JSON.stringify(state.stores));
    localStorage.setItem('omni_products', JSON.stringify(state.products));
    localStorage.setItem('omni_prices', JSON.stringify(state.prices));
    localStorage.setItem('omni_shopping', JSON.stringify(state.shoppingList));
    localStorage.setItem('omni_collapsed', JSON.stringify(state.collapsedCategories));
};

// Seed initial data from image if empty
const seedInitialData = () => {
    if (state.products.length > 0) return;

    const stores = [
        { id: '1', name: 'Gyomu Supa' },
        { id: '2', name: 'Summit' },
        { id: '3', name: 'Amazon' },
        { id: '4', name: 'Alimentation 1' },
        { id: '5', name: 'Alimentation 2' },
        { id: '6', name: 'Alimentation 3' }
    ];

    const products = [
        { id: 'p1', name: 'Riz 5kg (g)', category: 'nourriture', unit: 'g', order: 0 },
        { id: 'p2', name: 'Riz thai (g)', category: 'nourriture', unit: 'g', order: 1 },
        { id: 'p3', name: 'Salade', category: 'nourriture', unit: 'pce', order: 2 },
        { id: 'p4', name: 'Salade fresh', category: 'nourriture', unit: 'pce', order: 3 },
        { id: 'p5', name: 'Thon', category: 'nourriture', unit: 'pce', order: 4 },
        { id: 'p6', name: 'Tomate cerise', category: 'nourriture', unit: 'pce', order: 5 },
        { id: 'p7', name: 'Tomate', category: 'nourriture', unit: 'pce', order: 6 },
        { id: 'p8', name: 'Vinaigre sirop', category: 'nourriture', unit: 'g', order: 7 },
        { id: 'p9', name: 'Vinaigre basilic', category: 'nourriture', unit: 'g', order: 8 },
        { id: 'p10', name: 'Vitamine citron x6', category: 'nourriture', unit: 'pce', order: 9 },
        { id: 'p11', name: 'balsamic sauce', category: 'nourriture', unit: 'pce', order: 10 },
        { id: 'p12', name: 'Produits vaisselle 700ml', category: 'cuisine', unit: 'ml', order: 11 },
        { id: 'p13', name: 'Produits gazinière', category: 'cuisine', unit: 'ml', order: 12 },
        { id: 'p14', name: 'Produits évier', category: 'cuisine', unit: 'ml', order: 13 },
        { id: 'p15', name: 'Sopalin x2', category: 'cuisine', unit: 'pce', order: 14 },
        { id: 'p16', name: 'sac poubelle 20L (100sac)', category: 'cuisine', unit: 'pce', order: 15 },
        { id: 'p17', name: 'sac poubelle 20L mitaka', category: 'cuisine', unit: 'pce', order: 16 }
    ];

    const prices = [
        { productId: 'p1', storeId: '1', price: 3340, qty: 5000, unitPrice: 0.67 },
        { productId: 'p1', storeId: '2', price: 4780, qty: 5000, unitPrice: 0.96 },
        { productId: 'p1', storeId: '3', price: 3250, qty: 5000, unitPrice: 0.65 },
        { productId: 'p2', storeId: '2', price: 780, qty: 450, unitPrice: 1.73 },
        { productId: 'p2', storeId: '3', price: 8850, qty: 10000, unitPrice: 0.89 },
        { productId: 'p3', storeId: '1', price: 69, qty: 1, unitPrice: 69 },
        { productId: 'p4', storeId: '1', price: 128, qty: 1, unitPrice: 128 },
        { productId: 'p4', storeId: '2', price: 89, qty: 1, unitPrice: 89 },
        { productId: 'p4', storeId: '4', price: 98, qty: 2, unitPrice: 49 },
        { productId: 'p5', storeId: '1', price: 322, qty: 4, unitPrice: 80.50 },
        { productId: 'p5', storeId: '2', price: 386, qty: 4, unitPrice: 96.50 },
        { productId: 'p5', storeId: '5', price: 366, qty: 3, unitPrice: 122 },
        { productId: 'p5', storeId: '3', price: 1843, qty: 12, unitPrice: 153.58 },
        { productId: 'p6', storeId: '2', price: 258, qty: 1, unitPrice: 258 },
        { productId: 'p7', storeId: '1', price: 425, qty: 5, unitPrice: 85 },
        { productId: 'p7', storeId: '2', price: 458, qty: 6, unitPrice: 76.33 },
        { productId: 'p7', storeId: '5', price: 429, qty: 6, unitPrice: 71.50 },
        { productId: 'p8', storeId: '2', price: 1131, qty: 800, unitPrice: 1.41 },
        { productId: 'p8', storeId: '6', price: 775, qty: 900, unitPrice: 0.86 },
        { productId: 'p8', storeId: '3', price: 2958, qty: 3600, unitPrice: 0.82 },
        { productId: 'p9', storeId: '5', price: 614, qty: 250, unitPrice: 2.46 },
        { productId: 'p10', storeId: '2', price: 628, qty: 6, unitPrice: 104.67 },
        { productId: 'p10', storeId: '6', price: 537, qty: 6, unitPrice: 89.50 },
        { productId: 'p10', storeId: '3', price: 2764, qty: 30, unitPrice: 92.13 },
        { productId: 'p12', storeId: '2', price: 348, qty: 1, unitPrice: 348 },
        { productId: 'p12', storeId: '4', price: 298, qty: 1, unitPrice: 298 },
        { productId: 'p13', storeId: '2', price: 305, qty: 400, unitPrice: 0.76 },
        { productId: 'p13', storeId: '6', price: 239, qty: 400, unitPrice: 0.60 },
        { productId: 'p13', storeId: '3', price: 1218, qty: 1620, unitPrice: 0.75 },
        { productId: 'p14', storeId: '2', price: 208, qty: 270, unitPrice: 0.77 },
        { productId: 'p14', storeId: '6', price: 151, qty: 270, unitPrice: 0.56 },
        { productId: 'p14', storeId: '3', price: 1218, qty: 1620, unitPrice: 0.75 },
        { productId: 'p15', storeId: '2', price: 158, qty: 2, unitPrice: 79 },
        { productId: 'p15', storeId: '4', price: 310, qty: 1, unitPrice: 310 },
        { productId: 'p15', storeId: '5', price: 269, qty: 4, unitPrice: 67.25 },
        { productId: 'p16', storeId: '1', price: 218, qty: 100, unitPrice: 2.18 },
        { productId: 'p16', storeId: '4', price: 218, qty: 20, unitPrice: 10.90 },
        { productId: 'p17', storeId: '2', price: 370, qty: 1, unitPrice: 370 },
        { productId: 'p17', storeId: '4', price: 370, qty: 1, unitPrice: 370 },
        { productId: 'p17', storeId: '5', price: 370, qty: 1, unitPrice: 370 }
    ];

    state.stores = stores;
    state.products = products;
    state.prices = prices;
    saveState();
};

seedInitialData();

// --- Custom Dialogs ---
window.showAlert = (message) => {
    const modal = document.createElement('div');
    modal.className = 'modal-backdrop';
    modal.style = "position:fixed; top:0; left:0; right:0; bottom:0; background:rgba(0,0,0,0.8); z-index:4000; display:flex; align-items:center; padding:20px";
    modal.innerHTML = `
        <div class="glass-card" style="width:100%; max-width:350px; margin:0 auto; text-align:center">
            <p style="margin-bottom:20px">${message}</p>
            <button class="primary" onclick="this.closest('.modal-backdrop').remove()">OK</button>
        </div>
    `;
    document.body.appendChild(modal);
};

window.showConfirm = (message, onConfirm) => {
    const modal = document.createElement('div');
    modal.className = 'modal-backdrop';
    modal.style = "position:fixed; top:0; left:0; right:0; bottom:0; background:rgba(0,0,0,0.8); z-index:4000; display:flex; align-items:center; padding:20px";
    modal.innerHTML = `
        <div class="glass-card" style="width:100%; max-width:350px; margin:0 auto; text-align:center">
            <p style="margin-bottom:20px">${message}</p>
            <div class="flex gap-2">
                <button class="primary" id="confirm-ok">Confirmer</button>
                <button class="primary" style="background:var(--text-secondary)" onclick="this.closest('.modal-backdrop').remove()">Annuler</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    document.getElementById('confirm-ok').onclick = () => {
        onConfirm();
        modal.remove();
    };
};

const render = () => {
    const main = document.getElementById('main-content');
    switch (state.view) {
        case 'dashboard': renderDashboard(main); break;
        case 'comparison': renderComparison(main); break;
        case 'shopping-list': renderShoppingList(main); break;
        case 'settings': renderSettings(main); break;
        default: renderDashboard(main);
    }
};

// --- Views ---
function renderDashboard(container) {
    container.innerHTML = `
        <h1>OmniTool</h1>
        <div class="glass-card" style="background: linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(255, 255, 255, 0.7) 100%)">
            <h3>Bienvenue !</h3>
            <p class="text-secondary text-sm">Gérez vos courses intelligemment.</p>
            <div style="margin-top: 20px; display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                <button class="primary" onclick="switchView('comparison')">🔥 Comparer</button>
                <button class="primary" style="background: var(--success)" onclick="switchView('shopping-list')">🛒 Liste</button>
            </div>
        </div>
        
        <div class="glass-card">
            <h3>Tableau de bord</h3>
            <div class="flex justify-between" style="margin-top:10px">
                <span class="text-secondary">Produits suivis</span>
                <span>${state.products.length}</span>
            </div>
            <div class="flex justify-between">
                <span class="text-secondary">Magasins suivis</span>
                <span>${state.stores.length}</span>
            </div>
        </div>
    `;
}

function renderComparison(container) {
    container.innerHTML = `
        <div class="flex justify-between items-center" style="margin-bottom: 24px">
            <h1>Inventaire</h1>
            <div class="flex gap-2">
                 <button class="primary" style="width: auto; padding: 8px 16px; background:var(--success)" onclick="showAddProductModal()">+ Produit</button>
            </div>
        </div>
        
        <div id="categories-container">
            ${CATEGORIES.map(cat => renderCategory(cat)).join('')}
        </div>
        
        <div id="modal-container"></div>
    `;
}

function renderCategory(cat) {
    const isCollapsed = state.collapsedCategories.includes(cat.id);
    const catProducts = state.products
        .filter(p => (p.category || 'nourriture') === cat.id)
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

    return `
        <div class="category-section ${isCollapsed ? 'collapsed' : ''}" id="cat-${cat.id}">
            <div class="category-header" onclick="toggleCategory('${cat.id}')">
                <div class="category-title">
                    <span class="category-icon">${cat.icon}</span>
                    <span>${cat.name}</span>
                    <span class="text-secondary" style="font-size:12px; font-weight:400">(${catProducts.length})</span>
                </div>
                <div class="category-arrow">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                </div>
            </div>
            <div class="category-content">
                <div class="comparison-container">
                    <table class="comparison-table">
                        <thead>
                            <tr>
                                <th style="width:40px"></th>
                                <th class="product-cell text-sm">Produit</th>
                                ${state.stores.map(s => `<th>${s.name}</th>`).join('')}
                            </tr>
                        </thead>
                        <tbody id="list-${cat.id}">
                            ${catProducts.length === 0 ? `
                                <tr>
                                    <td colspan="${state.stores.length + 2}" style="padding:20px; color:var(--text-secondary); text-align:center">
                                        Aucun produit.
                                    </td>
                                </tr>
                            ` : catProducts.map(p => renderProductRow(p)).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
}

function renderProductRow(p) {
    const entries = state.prices.filter(pr => pr.productId === p.id);
    const minPrice = entries.length > 0 ? Math.min(...entries.map(e => e.unitPrice)) : null;

    const isInList = state.shoppingList.some(item => item.productId === p.id);

    return `
        <tr class="product-row" draggable="true" data-id="${p.id}" id="row-${p.id}" 
            ondragstart="handleDragStart(event)" 
            ondragover="handleDragOver(event)" 
            ondragleave="handleDragLeave(event)" 
            ondrop="handleDrop(event)">
            <td class="drag-handle" style="vertical-align: middle">
                <div class="flex flex-column items-center gap-2">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>
                    <input type="checkbox" ${isInList ? 'checked' : ''} onchange="toggleProductInList('${p.id}')" style="width: 18px; height: 18px; margin: 0; cursor: pointer" title="Ajouter à la liste">
                </div>
            </td>
            <td class="product-cell">
                <div class="flex justify-between items-start">
                    <div>
                        <div style="font-weight: 600">${p.name}</div>
                        <div class="text-secondary" style="font-size:10px">${p.unit || ''}</div>
                    </div>
                </div>
            </td>
            ${state.stores.map(s => {
        const entry = entries.find(pr => pr.storeId === s.id);
        const isBest = entry && entry.unitPrice === minPrice;
        return `
                    <td class="price-cell" onclick="showPriceModal('${p.id}', '${s.id}')">
                        ${entry ? `
                            <div class="${isBest ? 'best-price' : ''}" style="font-weight:${isBest ? '700' : '400'}">${entry.unitPrice.toFixed(2)}¥</div>
                            <div class="text-secondary" style="font-size:9px">${entry.price}¥/${entry.qty}</div>
                        ` : `<span style="opacity:0.2">--</span>`}
                    </td>
                `;
    }).join('')}
        </tr>
    `;
}

function renderShoppingList(container) {
    container.innerHTML = `
        <div class="flex justify-between items-center" style="margin-bottom: 24px">
            <h1>Ma Liste</h1>
            <button class="primary" style="width: auto; padding: 8px 16px" onclick="showAddToListModal()">+</button>
        </div>
        
        <div id="shopping-list-content">
            ${state.shoppingList.length === 0 ? `
                <div class="glass-card">
                    <p class="text-secondary text-center">Votre liste est vide.</p>
                </div>
            ` : (() => {
            const groups = {};
            state.shoppingList.forEach((item, index) => {
                const product = state.products.find(p => p.id === item.productId);
                if (!product) return;

                const entries = state.prices.filter(pr => pr.productId === item.productId);
                let storeId = 'unknown';
                let storeName = 'Autre / Sans prix';
                let bestPriceText = '';

                if (entries.length > 0) {
                    const minPrice = Math.min(...entries.map(e => e.unitPrice));
                    const bestEntry = entries.find(e => e.unitPrice === minPrice);
                    storeId = bestEntry.storeId;
                    const store = state.stores.find(s => s.id === storeId);
                    storeName = store ? store.name : 'Magasin inconnu';
                    bestPriceText = `${minPrice.toFixed(2)}¥`;
                }

                if (!groups[storeId]) {
                    groups[storeId] = { name: storeName, items: [] };
                }
                groups[storeId].items.push({ ...item, product, bestPriceText, originalIndex: index });
            });

            return Object.entries(groups).map(([sid, group]) => `
                    <div class="glass-card" style="margin-bottom: 20px; border-left: 4px solid var(--accent-color); padding: 15px">
                        <h3 style="margin-bottom: 12px; display: flex; align-items: center; gap: 8px; font-size: 16px">
                            <span style="font-size: 18px">🏪</span> ${group.name}
                        </h3>
                        <div class="list-group-items">
                            ${group.items.map(item => `
                                <div class="flex items-center gap-2" style="margin-bottom: 10px; padding: 5px 0; border-bottom: 1px solid var(--glass-border); text-decoration: ${item.checked ? 'line-through' : 'none'}; opacity: ${item.checked ? 0.6 : 1}">
                                    <input type="checkbox" ${item.checked ? 'checked' : ''} onchange="toggleItem(${item.originalIndex})" style="width: 22px; height: 22px; margin: 0; cursor: pointer">
                                    <div style="flex: 1">
                                        <div style="font-weight:600; font-size: 14px">${item.product.name}</div>
                                        <div style="display: flex; gap: 10px; align-items: center">
                                            ${item.bestPriceText ? `<span class="best-price" style="font-size:12px">${item.bestPriceText}</span>` : ''}
                                            ${item.note ? `<span class="text-secondary" style="font-size:11px">${item.note}</span>` : ''}
                                        </div>
                                    </div>
                                    <button onclick="removeFromList(${item.originalIndex})" style="background:none; border:none; color:var(--danger); font-size:22px; cursor: pointer; padding: 0 5px">×</button>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `).join('');
        })()}
        </div>
    `;
}

function renderSettings(container) {
    container.innerHTML = `
        <h1>Paramètres</h1>
        <div class="glass-card">
            <h3>Magasins</h3>
            <div id="stores-list" style="margin: 15px 0">
                ${state.stores.map(s => `
                    <div class="flex justify-between items-center" style="margin-bottom:10px">
                        <span>${s.name}</span>
                        <button onclick="removeStore('${s.id}')" style="background:none; border:none; color:var(--danger)">Supprimer</button>
                    </div>
                `).join('')}
            </div>
            <input type="text" id="new-store-name" placeholder="Nouveau magasin">
            <button class="primary" onclick="addStore()">Ajouter</button>
        </div>
        
        <div class="glass-card">
             <h3>Données</h3>
             <button class="primary" style="background:var(--success); margin-bottom: 12px" onclick="syncWithSheet()">🔄 Synchroniser Google Sheet</button>
             <button class="primary" style="background:var(--danger)" onclick="clearAllData()">Réinitialiser l'application</button>
        </div>
    `;
}

// --- Modals ---
window.showAddProductModal = () => {
    const modal = document.createElement('div');
    modal.className = 'modal-backdrop';
    modal.style = "position:fixed; top:0; left:0; right:0; bottom:0; background:rgba(0,0,0,0.8); z-index:2000; display:flex; align-items:center; padding:20px";
    modal.innerHTML = `
        <div class="glass-card" style="width:100%; max-width:400px; margin:0 auto">
            <h3>Nouveau Produit</h3>
            <label class="text-sm text-secondary">Catégorie</label>
            <select id="p-category">
                ${CATEGORIES.map(cat => `<option value="${cat.id}">${cat.name}</option>`).join('')}
            </select>
            <input type="text" id="p-name" placeholder="Nom (ex: Lait, Riz)">
            <input type="text" id="p-unit" placeholder="Unité (ex: kg, pack, litre)">
            
            <div class="flex gap-2">
                <button class="primary" onclick="addProduct()">Enregistrer</button>
                <button class="primary" style="background:var(--text-secondary)" onclick="this.closest('.modal-backdrop').remove()">Annuler</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
};

window.showPriceModal = (productId, storeId) => {
    const product = state.products.find(p => p.id === productId);
    const store = state.stores.find(s => s.id === storeId);
    const entry = state.prices.find(p => p.productId === productId && p.storeId === storeId);

    const modal = document.createElement('div');
    modal.className = 'modal-backdrop';
    modal.style = "position:fixed; top:0; left:0; right:0; bottom:0; background:rgba(0,0,0,0.8); z-index:2000; display:flex; align-items:center; padding:20px";
    modal.innerHTML = `
        <div class="glass-card" style="width:100%; max-width:400px; margin:0 auto">
            <h3>${product.name} @ ${store.name}</h3>
            
            <label class="text-sm text-secondary">Prix Total (¥)</label>
            <input type="number" id="f-price" value="${entry ? entry.price : ''}" placeholder="0">
            
            <label class="text-sm text-secondary">Quantité / Volume</label>
            <input type="number" id="f-qty" value="${entry ? entry.qty : 1}" placeholder="1">
            
            <div class="flex justify-between items-center" style="margin: 15px 0; background: rgba(0,0,0,0.1); padding: 15px; border-radius: 12px; border: 1px solid var(--glass-border)">
                <span>Prix unitaire:</span>
                <span id="unit-calc" style="font-weight:700; color:var(--success)">-- ¥</span>
            </div>

            <div class="flex gap-2">
                <button class="primary" onclick="savePrice('${productId}', '${storeId}')">Enregistrer</button>
                <button class="primary" style="background:var(--text-secondary)" onclick="this.closest('.modal-backdrop').remove()">Annuler</button>
            </div>
            
            <button class="primary" style="margin-top:10px; background:var(--accent-hover)" onclick="startCameraScanner('${productId}', '${storeId}')">📸 Scanner</button>
            <button class="primary" style="margin-top:10px; background:var(--danger); opacity: 0.8" onclick="removeProduct('${productId}')">Supprimer Produit</button>
        </div>
    `;
    document.body.appendChild(modal);

    const pIn = document.getElementById('f-price');
    const qIn = document.getElementById('f-qty');
    const res = document.getElementById('unit-calc');
    const update = () => {
        const p = parseFloat(pIn.value) || 0;
        const q = parseFloat(qIn.value) || 1;
        res.innerText = (p / q).toFixed(2) + ' ¥';
    };
    pIn.addEventListener('input', update);
    qIn.addEventListener('input', update);
    if (entry) update();
};

window.showAddToListModal = () => {
    const modal = document.createElement('div');
    modal.className = 'modal-backdrop';
    modal.style = "position:fixed; top:0; left:0; right:0; bottom:0; background:rgba(0,0,0,0.8); z-index:2000; display:flex; align-items:center; padding:20px";
    modal.innerHTML = `
        <div class="glass-card" style="width:100%; max-width:400px; margin:0 auto">
            <h3>Ajouter à la liste</h3>
            <select id="sl-product">
                ${state.products.map(p => `<option value="${p.id}">${p.name}</option>`).join('')}
            </select>
            <input type="text" id="sl-note" placeholder="Note">
            <div class="flex gap-2">
                <button class="primary" onclick="addToList()">Ajouter</button>
                <button class="primary" style="background:var(--text-secondary)" onclick="this.closest('.modal-backdrop').remove()">Annuler</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
};

// --- Actions ---
window.switchView = (view) => {
    state.view = view;
    document.querySelectorAll('.nav-item').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.view === view);
    });
    render();
};

window.toggleCategory = (id) => {
    if (state.collapsedCategories.includes(id)) {
        state.collapsedCategories = state.collapsedCategories.filter(c => c !== id);
    } else {
        state.collapsedCategories.push(id);
    }
    saveState();
    render();
};

window.addProduct = () => {
    const name = document.getElementById('p-name').value;
    const unit = document.getElementById('p-unit').value;
    const category = document.getElementById('p-category').value;

    if (!name) return;

    const productId = Date.now().toString();
    state.products.push({ id: productId, name, unit, category, order: state.products.length });

    saveState();
    document.querySelector('.modal-backdrop').remove();
    render();
};

window.savePrice = (productId, storeId) => {
    const price = parseFloat(document.getElementById('f-price').value);
    const qty = parseFloat(document.getElementById('f-qty').value) || 1;
    if (isNaN(price)) return;

    const unitPrice = price / qty;
    const existing = state.prices.findIndex(p => p.productId === productId && p.storeId === storeId);
    if (existing > -1) {
        state.prices[existing] = { productId, storeId, price, qty, unitPrice };
    } else {
        state.prices.push({ productId, storeId, price, qty, unitPrice });
    }
    saveState();
    document.querySelector('.modal-backdrop').remove();
    render();
};

window.addStore = () => {
    const input = document.getElementById('new-store-name');
    if (!input.value) return;
    state.stores.push({ id: Date.now().toString(), name: input.value });
    saveState();
    input.value = '';
    render();
};

window.removeStore = (id) => {
    state.stores = state.stores.filter(s => s.id !== id);
    state.prices = state.prices.filter(p => p.storeId !== id);
    saveState();
    render();
};

window.removeProduct = (id) => {
    showConfirm("Supprimer ce produit ?", () => {
        state.products = state.products.filter(p => p.id !== id);
        state.prices = state.prices.filter(p => p.productId !== id);
        state.shoppingList = state.shoppingList.filter(item => item.productId !== id);
        saveState();
        const modal = document.querySelector('.modal-backdrop');
        if (modal) modal.remove();
        render();
    });
};

window.addToList = () => {
    const productId = document.getElementById('sl-product').value;
    const note = document.getElementById('sl-note').value;
    state.shoppingList.push({ productId, note, checked: false });
    saveState();
    document.querySelector('.modal-backdrop').remove();
    render();
};

window.toggleProductInList = (productId) => {
    const index = state.shoppingList.findIndex(item => item.productId === productId);
    if (index > -1) {
        state.shoppingList.splice(index, 1);
    } else {
        state.shoppingList.push({ productId, note: '', checked: false });
    }
    saveState();
    render();
};

window.toggleItem = (index) => {
    state.shoppingList[index].checked = !state.shoppingList[index].checked;
    saveState();
    render();
};

window.removeFromList = (index) => {
    state.shoppingList.splice(index, 1);
    saveState();
    render();
};

window.clearAllData = () => {
    showConfirm("Voulez-vous vraiment TOUT effacer ?", () => {
        localStorage.clear();
        location.reload();
    });
};

window.syncWithSheet = async () => {
    const btn = event.target;
    const originalText = btn.innerText;
    btn.innerText = "⏳ Synchronisation...";
    btn.disabled = true;

    try {
        const response = await fetch('https://docs.google.com/spreadsheets/d/1kPqoAFZi9dmURaFEIKKoYGrXh1Eu9pjoOZgtaoBuR7o/export?format=csv&gid=0');
        if (!response.ok) throw new Error("Erreur de réseau");
        const csvData = await response.text();
        const rows = csvData.split('\n');

        const stores = [
            { id: "1", name: "Gyomu Supa" },
            { id: "2", name: "Summit" },
            { id: "3", name: "Odakyu OX" },
            { id: "4", name: "Maruetsu" },
            { id: "5", name: "Matsumoto" },
            { id: "6", name: "Create" },
            { id: "7", name: "Amazon" }
        ];

        const products = [];
        const prices = [];
        let currentCategory = "nourriture";
        let productCounter = 1;

        function parsePrice(str) {
            if (!str) return 0;
            str = str.trim().replace(/^"|"$/g, '');
            if (str.includes('DIV/0') || str.includes('VALUE')) return 0;
            return parseFloat(str.replace(/[¥, ]/g, '')) || 0;
        }

        rows.forEach(row => {
            // Robust CSV line parsing (handles simple cases and trimmed whitespace)
            const cols = row.split(',').map(c => c.trim().replace(/^"|"$/g, '').trim());
            if (cols.length < 2) return;

            const firstCol = cols[0].toUpperCase();
            const secondCol = cols[1].toUpperCase();

            // Detect category changes
            if (secondCol.includes('NOURRITURE')) currentCategory = 'nourriture';
            else if (secondCol.includes('CUISINE')) currentCategory = 'cuisine';
            else if (secondCol.includes('SALLE DE BAIN')) currentCategory = 'salle-de-bain';
            else if (secondCol.includes('MAISON')) currentCategory = 'maison';

            // Only process rows that are products (TRUE/FALSE in first column)
            if (firstCol === 'FALSE' || firstCol === 'TRUE') {
                const name = cols[1];
                if (!name) return;

                const pid = 'p' + productCounter++;
                const unitMatch = name.match(/\(([^)]+)\)/);
                const unit = unitMatch ? unitMatch[1] : (currentCategory === 'nourriture' ? 'g' : (currentCategory === 'cuisine' ? 'ml' : 'pce'));

                products.push({ id: pid, name, category: currentCategory, unit, order: products.length });
                [0, 1, 2, 3, 4, 5, 6].forEach(storeIndex => {
                    const sid = (storeIndex + 1).toString();
                    const startCol = 2 + storeIndex * 3;
                    let v1 = parsePrice(cols[startCol]);
                    let qty = parsePrice(cols[startCol + 1]) || 1;
                    let v2 = parsePrice(cols[startCol + 2]);
                    let packPrice = 0, unitPrice = 0;
                    if (v1 > 0 && v2 > 0) {
                        if (Math.abs(v1 * qty - v2) < Math.abs(v1 / qty - v2)) { unitPrice = v1; packPrice = v2; }
                        else { packPrice = v1; unitPrice = v2; }
                    } else if (v1 > 0) { packPrice = v1; unitPrice = v1 / qty; }
                    else if (v2 > 0) { packPrice = v2; unitPrice = v2 / qty; }
                    if (packPrice > 0) {
                        prices.push({ productId: pid, storeId: sid, price: packPrice, qty, unitPrice: parseFloat(unitPrice.toFixed(2)) });
                    }
                });
            }
        });

        state.stores = stores;
        state.products = products;
        state.prices = prices;
        saveState();
        showAlert(`✅ ${products.length} produits synchronisés !`);
        render();
    } catch (e) {
        showAlert("❌ Erreur de synchro : " + e.message);
    } finally {
        btn.innerText = originalText;
        btn.disabled = false;
    }
};

// --- Drag & Drop ---
let draggedId = null;

window.handleDragStart = (e) => {
    draggedId = e.currentTarget.dataset.id;
    e.dataTransfer.effectAllowed = 'move';
    e.currentTarget.classList.add('dragging');
};

window.handleDragOver = (e) => {
    e.preventDefault();
    const row = e.currentTarget;
    if (row.dataset.id !== draggedId) {
        row.classList.add('drag-over');
    }
};

window.handleDragLeave = (e) => {
    e.currentTarget.classList.remove('drag-over');
};

window.handleDrop = (e) => {
    e.preventDefault();
    const targetId = e.currentTarget.dataset.id;
    e.currentTarget.classList.remove('drag-over');

    if (draggedId === targetId) return;

    const fromIndex = state.products.findIndex(p => p.id === draggedId);
    const toIndex = state.products.findIndex(p => p.id === targetId);

    const [movedProduct] = state.products.splice(fromIndex, 1);
    state.products.splice(toIndex, 0, movedProduct);

    // Update orders
    state.products.forEach((p, i) => p.order = i);

    saveState();
    render();
};

window.handleDragEnd = (e) => {
    e.currentTarget.classList.remove('dragging');
    document.querySelectorAll('.product-row').forEach(r => r.classList.remove('drag-over'));
};

// --- Scanner & OCR (Kept for completeness) ---
let cameraStream = null;

window.startCameraScanner = async (targetInputId, storeId) => {
    const scannerOverlay = document.createElement('div');
    scannerOverlay.className = 'scanner-overlay';
    scannerOverlay.innerHTML = `
        <video id="scanner-video" autoplay playsinline></video>
        <div class="scanner-guide"></div>
        <div id="scanner-result-overlay" style="position:absolute; bottom:120px; left:20px; right:20px; background:white; padding:20px; border-radius:20px; display:none; z-index:3001">
            <h4 style="margin-bottom:10px">Résultat</h4>
            <div id="detected-val" style="font-size:24px; font-weight:700; color:var(--success)">-- ¥</div>
            <div class="flex gap-2" style="margin-top:15px">
                <button class="primary" id="accept-ocr">Utiliser</button>
                <button class="primary" style="background:var(--text-secondary)" onclick="document.getElementById('scanner-result-overlay').style.display='none'; document.getElementById('capture-btn').disabled=false">Réessayer</button>
            </div>
        </div>
        <button class="close-scanner" onclick="stopCameraScanner()">×</button>
        <div class="scanner-controls"><button class="capture-btn" id="capture-btn"></button></div>
    `;
    document.body.appendChild(scannerOverlay);

    const video = document.getElementById('scanner-video');
    try {
        cameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        video.srcObject = cameraStream;
    } catch (err) {
        showAlert("Erreur caméra");
        stopCameraScanner();
    }

    document.getElementById('capture-btn').onclick = async () => {
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        canvas.getContext('2d').drawImage(video, 0, 0);

        try {
            const { data: { text } } = await Tesseract.recognize(canvas, 'eng');
            const numbers = text.replace(/,/g, '').match(/\d+/g);
            if (numbers) {
                const val = numbers.sort((a, b) => b.length - a.length)[0];
                document.getElementById('detected-val').innerText = val + ' ¥';
                document.getElementById('scanner-result-overlay').style.display = 'block';
                document.getElementById('accept-ocr').onclick = () => {
                    const inp = document.getElementById('f-price');
                    if (inp) { inp.value = val; inp.dispatchEvent(new Event('input')); }
                    stopCameraScanner();
                };
            }
        } catch (e) { showAlert("Erreur OCR"); }
    };
};

window.stopCameraScanner = () => {
    if (cameraStream) cameraStream.getTracks().forEach(t => t.stop());
    const o = document.querySelector('.scanner-overlay');
    if (o) o.remove();
};

// Init
document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
});

render();
