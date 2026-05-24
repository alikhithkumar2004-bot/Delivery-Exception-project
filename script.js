const form = document.getElementById('exception-form');
const tableBody = document.getElementById('table-body');
const filterType = document.getElementById('filter-type');
const filterStatus = document.getElementById('filter-status');
const countOpenEl = document.getElementById('count-open');
const countResolvedEl = document.getElementById('count-resolved');
const deleteModal = document.getElementById('delete-modal');
const confirmDeleteBtn = document.getElementById('confirm-delete');
const cancelDeleteBtn = document.getElementById('cancel-delete');

let openCount = 0;
let resolvedCount = 0;
let rowToDelete = null; 

function createExceptionRow(deliveryId, customerName, issueType, priority, status = "Open") {
    const tr = document.createElement('tr');
    
    if (priority === 'High') {
        tr.classList.add('priority-high');
    }

    let statusHtml = '';
    let disableResolve = '';

    if (status === 'Resolved') {
        tr.classList.add('status-resolved');
        statusHtml = `<span class="status-badge badge-resolved">Resolved</span>`;
        disableResolve = 'disabled';
        resolvedCount++;
    } else {
        statusHtml = `<span class="status-badge badge-open">Open</span>`;
        openCount++;
    }

    tr.innerHTML = `
        <td>${deliveryId}</td>
        <td>${customerName}</td>
        <td class="type-cell">${issueType}</td>
        <td>${priority}</td>
        <td class="status-cell">${statusHtml}</td>
        <td class="action-btns">
            <button class="action-btn resolve-btn" ${disableResolve}>Resolve</button>
            <button class="action-btn delete-btn">Delete</button>
        </td>
    `;

    tableBody.appendChild(tr);
    updateCounters();
}

createExceptionRow('DEL-1001', 'Likhith kumar A', 'Address Not Found', 'High', 'Open');
createExceptionRow('DEL-1002', 'Priya Gupta', 'Package Damaged', 'Medium', 'Open');

form.addEventListener('submit', function(event) {
    event.preventDefault(); 
    const deliveryId = document.getElementById('delivery-id').value;
    const customerName = document.getElementById('customer-name').value;
    const issueType = document.getElementById('issue-type').value;
    const priority = document.querySelector('input[name="priority"]:checked').value;
    
    createExceptionRow(deliveryId, customerName, issueType, priority, 'Open');
    
    form.reset();
    applyFilters();
});

tableBody.addEventListener('click', function(event) {
    const targetRow = event.target.closest('tr');

    if (event.target.classList.contains('resolve-btn')) {
        const statusCell = targetRow.querySelector('.status-cell');
        statusCell.innerHTML = `<span class="status-badge badge-resolved">Resolved</span>`;
        
        targetRow.classList.add('status-resolved');
        event.target.disabled = true;

        openCount--;
        resolvedCount++;
        updateCounters();
        applyFilters();
    }

    if (event.target.classList.contains('delete-btn')) {
        rowToDelete = targetRow; 
        deleteModal.classList.add('active'); 
    }
});

confirmDeleteBtn.addEventListener('click', function() {
    if (rowToDelete) {
        if (rowToDelete.classList.contains('status-resolved')) {
            resolvedCount--;
        } else {
            openCount--;
        }
        rowToDelete.remove(); 
        updateCounters();
        rowToDelete = null; 
    }
    deleteModal.classList.remove('active'); 
});

cancelDeleteBtn.addEventListener('click', function() {
    rowToDelete = null; 
    deleteModal.classList.remove('active'); 
});

function applyFilters() {
    const selectedType = filterType.value;
    const selectedStatus = filterStatus.value;
    const rows = tableBody.querySelectorAll('tr');

    rows.forEach(row => {
        const typeText = row.querySelector('.type-cell').textContent;
        const statusText = row.querySelector('.status-badge').textContent;

        const typeMatch = (selectedType === 'All' || typeText === selectedType);
        const statusMatch = (selectedStatus === 'All' || statusText === selectedStatus);

        if (typeMatch && statusMatch) {
            row.style.display = ''; 
        } else {
            row.style.display = 'none'; 
        }
    });
}
 
filterType.addEventListener('change', applyFilters);
filterStatus.addEventListener('change', applyFilters);

function updateCounters() {
    countOpenEl.textContent = openCount;
    countResolvedEl.textContent = resolvedCount;
}


