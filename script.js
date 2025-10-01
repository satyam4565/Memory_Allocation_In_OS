// Algorithm data
const algorithms = {
    'first-fit': {
        title: 'First Fit Algorithm',
        description: 'The First Fit algorithm searches for the first available memory block that is large enough to accommodate the requested memory size. It starts from the beginning of the memory and allocates to the first suitable block it finds. This approach is fast and simple but may lead to external fragmentation.',
        sourceCode: `#include <stdio.h>
#include <stdlib.h>

int total_memory_size;

struct node {
    int program_id;
    int size_in_kb;
    int start_add;
    struct node *next;
};

// First Fit allocation function
struct node* allocate(struct node* head) {
    struct node *n = create_node();
    
    // For the first node
    if(head == NULL) {
        if(n->size_in_kb <= total_memory_size) {
            n->start_add = 0;
            n->next = NULL;
            head = n;
            return head;
        }
    }
    // If there is sufficient space before first node
    else if(n->size_in_kb <= head->start_add) {
        n->start_add = 0;
        n->next = head;
        head = n;
        return head;
    }
    // Finding sufficient gap between nodes
    else {
        struct node* p = head;
        struct node* q = head->next;
        while(q != NULL) {
            if(n->size_in_kb <= (q->start_add - (p->start_add + p->size_in_kb))) {
                n->start_add = p->start_add + p->size_in_kb;
                p->next = n;
                n->next = q;
                return head;
            }
            p = p->next;
            q = q->next;
        }
        // Insert at end if space available
        if(n->size_in_kb <= (total_memory_size - (p->start_add + p->size_in_kb))) {
            n->start_add = p->start_add + p->size_in_kb;
            p->next = n;
            n->next = NULL;
            return head;
        }
    }
    return head;
}`,
        compileCommand: 'gcc -o first_fit First_Fit.c',
        runCommand: './first_fit'
    },
    'best-fit': {
        title: 'Best Fit Algorithm',
        description: 'The Best Fit algorithm searches for the smallest available memory block that is large enough to accommodate the requested memory size. It examines all available blocks and chooses the one that leaves the least amount of wasted space. This approach minimizes internal fragmentation but may be slower due to the need to search all blocks.',
        sourceCode: `#include <stdio.h>
#include <stdlib.h>
#include <limits.h>

int total_memory_size;

struct node {
    int program_id;
    int size_in_kb;
    int start_add;
    struct node *next;
};

// Best Fit allocation function
struct node* allocate(struct node* head) {
    struct node *n = create_node();
    int min_space = INT_MAX;
    struct node* s = NULL;
    struct node* e = NULL;
    
    // For the very first node
    if(head == NULL) {
        if(n->size_in_kb <= total_memory_size) {
            n->start_add = 0;
            n->next = NULL;
            head = n;
            return head;
        }
    }
    else {
        // If there is sufficient space before first node
        if(n->size_in_kb <= head->start_add) {
            if(head->start_add < min_space) {
                min_space = head->start_add;
                s = NULL;
                e = head;
            }
        }
        
        // Finding minimum gap between nodes
        struct node* p = head;
        struct node* q = head->next;
        while(q != NULL) {
            if(n->size_in_kb <= (q->start_add - (p->start_add + p->size_in_kb))) {
                if(q->start_add - (p->start_add + p->size_in_kb) < min_space) {
                    min_space = q->start_add - (p->start_add + p->size_in_kb);
                    s = p;
                    e = q;
                }
            }
            p = p->next;
            q = q->next;
        }
        
        // Check gap at end
        if(n->size_in_kb <= (total_memory_size - (p->start_add + p->size_in_kb))) {
            if(total_memory_size - (p->start_add + p->size_in_kb) < min_space) {
                min_space = total_memory_size - (p->start_add + p->size_in_kb);
                s = p;
                e = NULL;
            }
        }
    }
    
    // Allocate based on best fit
    if(s == NULL && e != NULL) {
        n->start_add = 0;
        n->next = e;
        head = n;
    }
    else if(s != NULL && e != NULL) {
        n->start_add = s->start_add + s->size_in_kb;
        s->next = n;
        n->next = e;
    }
    else if(s != NULL && e == NULL) {
        n->start_add = s->start_add + s->size_in_kb;
        s->next = n;
        n->next = NULL;
    }
    
    return head;
}`,
        compileCommand: 'gcc -o best_fit Best_Fit.c',
        runCommand: './best_fit'
    },
    'worst-fit': {
        title: 'Worst Fit Algorithm',
        description: 'The Worst Fit algorithm searches for the largest available memory block and allocates the requested memory there. This approach aims to reduce external fragmentation by leaving larger free blocks for future allocations. While it may seem counterintuitive, it can be effective in certain scenarios.',
        sourceCode: `#include <stdio.h>
#include <stdlib.h>
#include <limits.h>

int total_memory_size;

struct node {
    int program_id;
    int size_in_kb;
    int start_add;
    struct node *next;
};

// Worst Fit allocation function
struct node* allocate(struct node* head) {
    struct node *n = create_node();
    int max_space = INT_MIN;
    struct node* s = NULL;
    struct node* e = NULL;
    
    // For the very first node
    if(head == NULL) {
        if(n->size_in_kb <= total_memory_size) {
            n->start_add = 0;
            n->next = NULL;
            head = n;
            return head;
        }
    }
    else {
        // If there is sufficient space before first node
        if(n->size_in_kb <= head->start_add) {
            if(head->start_add > max_space) {
                max_space = head->start_add;
                s = NULL;
                e = head;
            }
        }
        
        // Finding maximum gap between nodes
        struct node* p = head;
        struct node* q = head->next;
        while(q != NULL) {
            if(n->size_in_kb <= (q->start_add - (p->start_add + p->size_in_kb))) {
                if(q->start_add - (p->start_add + p->size_in_kb) > max_space) {
                    max_space = q->start_add - (p->start_add + p->size_in_kb);
                    s = p;
                    e = q;
                }
            }
            p = p->next;
            q = q->next;
        }
        
        // Check gap at end
        if(n->size_in_kb <= (total_memory_size - (p->start_add + p->size_in_kb))) {
            if(total_memory_size - (p->start_add + p->size_in_kb) > max_space) {
                max_space = total_memory_size - (p->start_add + p->size_in_kb);
                s = p;
                e = NULL;
            }
        }
    }
    
    // Allocate based on worst fit
    if(s == NULL && e != NULL) {
        n->start_add = 0;
        n->next = e;
        head = n;
    }
    else if(s != NULL && e != NULL) {
        n->start_add = s->start_add + s->size_in_kb;
        s->next = n;
        n->next = e;
    }
    else if(s != NULL && e == NULL) {
        n->start_add = s->start_add + s->size_in_kb;
        s->next = n;
        n->next = NULL;
    }
    
    return head;
}`,
        compileCommand: 'gcc -o worst_fit Worst_Fit.c',
        runCommand: './worst_fit'
    }
};

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Add click listeners to algorithm cards
    const algorithmCards = document.querySelectorAll('.algorithm-card');
    algorithmCards.forEach(card => {
        card.addEventListener('click', function() {
            const algorithm = this.getAttribute('data-algorithm');
            showAlgorithmDetails(algorithm);
        });
    });
});

// Show algorithm details
function showAlgorithmDetails(algorithm) {
    const algorithmData = algorithms[algorithm];
    if (!algorithmData) return;

    // Update content
    document.getElementById('selected-algorithm-title').textContent = algorithmData.title;
    document.getElementById('algorithm-description').textContent = algorithmData.description;
    document.getElementById('source-code').textContent = algorithmData.sourceCode;
    document.getElementById('compile-command').textContent = algorithmData.compileCommand;
    document.getElementById('run-command').textContent = algorithmData.runCommand;

    // Show details section
    document.querySelector('.algorithm-selector').style.display = 'none';
    document.getElementById('algorithm-details').style.display = 'block';

    // Update memory visualization
    updateMemoryVisualization();
}

// Show algorithm selector
function showAlgorithmSelector() {
    document.querySelector('.algorithm-selector').style.display = 'block';
    document.getElementById('algorithm-details').style.display = 'none';
}

// Copy to clipboard function
function copyToClipboard(elementId) {
    const element = document.getElementById(elementId);
    const text = element.textContent;
    
    navigator.clipboard.writeText(text).then(function() {
        // Show success feedback
        const button = element.parentElement.querySelector('.copy-btn');
        const originalText = button.innerHTML;
        button.innerHTML = '<i class="fas fa-check"></i>';
        button.style.background = '#28a745';
        
        setTimeout(() => {
            button.innerHTML = originalText;
            button.style.background = '#4a4a4a';
        }, 2000);
    }).catch(function(err) {
        console.error('Could not copy text: ', err);
    });
}

// Memory visualization
function updateMemoryVisualization() {
    const memoryBar = document.getElementById('memory-bar');
    const totalMemory = 1000; // Example: 1000 KB
    const usedMemory = 650; // Example: 650 KB
    const freeMemory = totalMemory - usedMemory;

    // Clear existing blocks
    memoryBar.innerHTML = '<div class="memory-label">Memory Layout</div>';

    // Add memory blocks (example data)
    const blocks = [
        { id: 1, size: 200, start: 0, type: 'allocated' },
        { id: 2, size: 150, start: 200, type: 'allocated' },
        { id: 'free1', size: 100, start: 350, type: 'free' },
        { id: 3, size: 300, start: 450, type: 'allocated' },
        { id: 'free2', size: 250, start: 750, type: 'free' }
    ];

    blocks.forEach(block => {
        const blockElement = document.createElement('div');
        blockElement.className = `memory-block ${block.type}`;
        blockElement.style.left = `${(block.start / totalMemory) * 100}%`;
        blockElement.style.width = `${(block.size / totalMemory) * 100}%`;
        
        if (block.type === 'allocated') {
            blockElement.textContent = `P${block.id}`;
        } else {
            blockElement.textContent = 'Free';
        }
        
        memoryBar.appendChild(blockElement);
    });

    // Update info
    document.getElementById('total-memory').textContent = `${totalMemory} KB`;
    document.getElementById('used-memory').textContent = `${usedMemory} KB`;
    document.getElementById('free-memory').textContent = `${freeMemory} KB`;
}

// Add smooth scrolling
function smoothScrollTo(element) {
    element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Add keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const detailsSection = document.getElementById('algorithm-details');
        if (detailsSection.style.display !== 'none') {
            showAlgorithmSelector();
        }
    }
});

// Add loading animation
function showLoading() {
    const loadingElement = document.createElement('div');
    loadingElement.className = 'loading';
    loadingElement.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
    document.body.appendChild(loadingElement);
    
    setTimeout(() => {
        loadingElement.remove();
    }, 1000);
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Add some initial animations
    const cards = document.querySelectorAll('.algorithm-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}); 