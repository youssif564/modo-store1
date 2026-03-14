// Theme JavaScript

(function() {
  'use strict';

  // Cart functionality
  const Cart = {
    init: function() {
      this.bindEvents();
    },

    bindEvents: function() {
      // Add to cart buttons
      document.querySelectorAll('[data-add-to-cart]').forEach(btn => {
        btn.addEventListener('click', this.addToCart.bind(this));
      });

      // Quantity inputs
      document.querySelectorAll('[data-qty-input]').forEach(input => {
        input.addEventListener('change', this.updateQuantity.bind(this));
      });
    },

    addToCart: function(e) {
      const btn = e.currentTarget;
      const variantId = btn.getAttribute('data-product-id');
      
      if (!variantId) return;

      btn.disabled = true;
      btn.innerHTML = 'Adding...';

      const data = {
        items: [{
          id: variantId,
          quantity: 1
        }]
      };

      fetch(window.theme.routes.cart_add_url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      })
      .then(response => response.json())
      .then(data => {
        if (data.items) {
          this.updateCartCount(data.item_count);
          this.showNotification('Item added to cart!');
        }
      })
      .catch(error => {
        console.error('Error:', error);
        this.showNotification('Error adding item to cart', 'error');
      })
      .finally(() => {
        btn.disabled = false;
        btn.innerHTML = 'Add';
      });
    },

    updateQuantity: function(e) {
      const input = e.currentTarget;
      const itemKey = input.getAttribute('data-item-key');
      const quantity = parseInt(input.value);

      if (!itemKey) return;

      const data = {
        updates: {
          [itemKey]: quantity
        }
      };

      fetch(window.theme.routes.cart_update_url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      })
      .then(response => response.json())
      .then(data => {
        this.updateCartCount(data.item_count);
        if (quantity === 0) {
          const item = input.closest('[data-cart-item]');
          if (item) item.remove();
        }
        // Reload page to update totals
        window.location.reload();
      })
      .catch(error => {
        console.error('Error:', error);
      });
    },

    updateCartCount: function(count) {
      document.querySelectorAll('[data-cart-count]').forEach(el => {
        el.textContent = count;
      });
    },

    showNotification: function(message, type = 'success') {
      const notification = document.createElement('div');
      notification.className = `notification notification--${type}`;
      notification.textContent = message;
      
      document.body.appendChild(notification);
      
      setTimeout(() => {
        notification.classList.add('notification--show');
      }, 10);
      
      setTimeout(() => {
        notification.classList.remove('notification--show');
        setTimeout(() => notification.remove(), 300);
      }, 3000);
    }
  };

  // Product form functionality
  const ProductForm = {
    init: function() {
      this.bindEvents();
    },

    bindEvents: function() {
      const form = document.querySelector('[data-product-form]');
      if (!form) return;

      // Variant option changes
      form.querySelectorAll('input[type="radio"]').forEach(input => {
        input.addEventListener('change', this.updateVariant.bind(this));
      });
    },

    updateVariant: function(e) {
      const form = e.target.closest('[data-product-form]');
      const variantSelect = form.querySelector('[data-variant-select]');
      
      if (!variantSelect) return;

      // Get selected options
      const selectedOptions = Array.from(form.querySelectorAll('input[type="radio"]:checked'))
        .map(input => input.value);

      // Find matching variant
      const options = Array.from(variantSelect.options);
      const matchingOption = options.find(option => {
        const variantTitle = option.text.split(' - ')[0];
        return selectedOptions.every(opt => variantTitle.includes(opt));
      });

      if (matchingOption) {
        variantSelect.value = matchingOption.value;
        this.updatePrice(matchingOption);
      }
    },

    updatePrice: function(option) {
      const price = option.getAttribute('data-price');
      const comparePrice = option.getAttribute('data-compare-price');
      
      const priceContainer = document.querySelector('.product__price');
      if (!priceContainer) return;

      if (comparePrice && parseInt(comparePrice) > parseInt(price)) {
        priceContainer.innerHTML = `
          <span class="product__sale-price">${this.formatMoney(price)}</span>
          <span class="product__regular-price">${this.formatMoney(comparePrice)}</span>
        `;
      } else {
        priceContainer.innerHTML = `
          <span class="product__current-price">${this.formatMoney(price)}</span>
        `;
      }
    },

    formatMoney: function(cents) {
      const amount = (cents / 100).toFixed(2);
      return 'LE ' + amount;
    }
  };

  // Initialize on DOM ready
  document.addEventListener('DOMContentLoaded', function() {
    Cart.init();
    ProductForm.init();
  });

})();
