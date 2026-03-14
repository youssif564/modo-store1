// ============================================
// MODO - Main JavaScript
// ============================================

(function() {
  'use strict';

  // ============================================
  // CART FUNCTIONALITY
  // ============================================
  const Cart = {
    items: JSON.parse(localStorage.getItem('cart')) || [],

    init: function() {
      this.bindEvents();
      this.updateCartCount();
    },

    bindEvents: function() {
      // Add to cart buttons
      document.querySelectorAll('.btn-add').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          const product = btn.getAttribute('data-product');
          const price = parseFloat(btn.getAttribute('data-price'));
          const title = btn.closest('.product-card').querySelector('.product-title a').textContent;
          const image = btn.closest('.product-card').querySelector('.product-image')?.src || '';
          this.addItem(product, title, price, image);
        });
      });

      // Quantity buttons on cart page
      document.querySelectorAll('[data-qty-decrease]').forEach(btn => {
        btn.addEventListener('click', () => {
          const input = btn.parentElement.querySelector('.cart-qty-input');
          const key = input.getAttribute('data-item-key');
          const currentValue = parseInt(input.value);
          if (currentValue > 1) {
            input.value = currentValue - 1;
            this.updateQuantity(key, currentValue - 1);
          } else {
            this.removeItem(key);
          }
        });
      });

      document.querySelectorAll('[data-qty-increase]').forEach(btn => {
        btn.addEventListener('click', () => {
          const input = btn.parentElement.querySelector('.cart-qty-input');
          const key = input.getAttribute('data-item-key');
          const currentValue = parseInt(input.value);
          input.value = currentValue + 1;
          this.updateQuantity(key, currentValue + 1);
        });
      });

      // Remove item buttons
      document.querySelectorAll('[data-remove-item]').forEach(btn => {
        btn.addEventListener('click', () => {
          const key = btn.getAttribute('data-item-key');
          this.removeItem(key);
        });
      });
    },

    addItem: function(id, title, price, image) {
      const existingItem = this.items.find(item => item.id === id);
      
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        this.items.push({
          id: id,
          title: title,
          price: price,
          image: image,
          quantity: 1
        });
      }

      this.saveCart();
      this.updateCartCount();
      this.showNotification('Item added to cart!');
    },

    updateQuantity: function(id, quantity) {
      const item = this.items.find(item => item.id === id);
      if (item) {
        item.quantity = quantity;
        this.saveCart();
        this.updateCartCount();
        if (window.location.pathname.includes('cart')) {
          window.location.reload();
        }
      }
    },

    removeItem: function(id) {
      this.items = this.items.filter(item => item.id !== id);
      this.saveCart();
      this.updateCartCount();
      if (window.location.pathname.includes('cart')) {
        window.location.reload();
      }
    },

    saveCart: function() {
      localStorage.setItem('cart', JSON.stringify(this.items));
    },

    updateCartCount: function() {
      const count = this.items.reduce((total, item) => total + item.quantity, 0);
      document.querySelectorAll('.cart-count').forEach(el => {
        el.textContent = count;
      });
    },

    getTotal: function() {
      return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    },

    showNotification: function(message) {
      const notification = document.getElementById('cartNotification');
      if (notification) {
        notification.querySelector('.notification-text').textContent = message;
        notification.classList.add('show');
        setTimeout(() => {
          notification.classList.remove('show');
        }, 3000);
      }
    },

    clear: function() {
      this.items = [];
      this.saveCart();
      this.updateCartCount();
    }
  };

  // ============================================
  // MOBILE MENU
  // ============================================
  const MobileMenu = {
    init: function() {
      const toggle = document.querySelector('.menu-toggle');
      const menu = document.querySelector('.mobile-menu');
      
      if (toggle && menu) {
        toggle.addEventListener('click', () => {
          menu.classList.toggle('open');
        });
      }
    }
  };

  // ============================================
  // PRODUCT IMAGE SLIDER
  // ============================================
  const ProductSlider = {
    init: function() {
      const slider = document.querySelector('.product-media-slider');
      const prevBtn = document.querySelector('[data-media-prev]');
      const nextBtn = document.querySelector('[data-media-next]');
      const counter = document.querySelector('[data-current-slide]');
      
      if (!slider) return;

      const slides = slider.querySelectorAll('.product-media-slide');
      if (slides.length <= 1) return;

      let currentSlide = 0;

      const showSlide = (index) => {
        slides.forEach((slide, i) => {
          slide.classList.toggle('active', i === index);
        });
        if (counter) {
          counter.textContent = index + 1;
        }
      };

      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          currentSlide = (currentSlide - 1 + slides.length) % slides.length;
          showSlide(currentSlide);
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          currentSlide = (currentSlide + 1) % slides.length;
          showSlide(currentSlide);
        });
      }
    }
  };

  // ============================================
  // QUANTITY SELECTOR
  // ============================================
  const QuantitySelector = {
    init: function() {
      document.querySelectorAll('[data-quantity-decrease]').forEach(btn => {
        btn.addEventListener('click', () => {
          const input = btn.parentElement.querySelector('[data-quantity-input]');
          const currentValue = parseInt(input.value);
          if (currentValue > 1) {
            input.value = currentValue - 1;
          }
        });
      });

      document.querySelectorAll('[data-quantity-increase]').forEach(btn => {
        btn.addEventListener('click', () => {
          const input = btn.parentElement.querySelector('[data-quantity-input]');
          const currentValue = parseInt(input.value);
          input.value = currentValue + 1;
        });
      });
    }
  };

  // ============================================
  // VARIANT SELECTOR
  // ============================================
  const VariantSelector = {
    init: function() {
      const variantInputs = document.querySelectorAll('.product-option-input');
      
      variantInputs.forEach(input => {
        input.addEventListener('change', () => {
          // In a real implementation, this would update the variant ID
          // and potentially the price
          console.log('Variant changed:', input.value);
        });
      });
    }
  };

  // ============================================
  // SEARCH FUNCTIONALITY
  // ============================================
  const Search = {
    init: function() {
      const searchBtn = document.querySelector('.search-icon');
      
      if (searchBtn) {
        searchBtn.addEventListener('click', () => {
          const query = prompt('Search for products:');
          if (query) {
            window.location.href = `search.html?q=${encodeURIComponent(query)}`;
          }
        });
      }
    }
  };

  // ============================================
  // SMOOTH SCROLL
  // ============================================
  const SmoothScroll = {
    init: function() {
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
          e.preventDefault();
          const target = document.querySelector(this.getAttribute('href'));
          if (target) {
            target.scrollIntoView({
              behavior: 'smooth'
            });
          }
        });
      });
    }
  };

  // ============================================
  // LAZY LOADING IMAGES
  // ============================================
  const LazyLoad = {
    init: function() {
      if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              const img = entry.target;
              img.src = img.dataset.src || img.src;
              img.classList.remove('lazy');
              observer.unobserve(img);
            }
          });
        });

        document.querySelectorAll('img.lazy').forEach(img => {
          imageObserver.observe(img);
        });
      }
    }
  };

  // ============================================
  // STICKY HEADER
  // ============================================
  const StickyHeader = {
    init: function() {
      const header = document.querySelector('.header');
      let lastScroll = 0;

      if (header) {
        window.addEventListener('scroll', () => {
          const currentScroll = window.pageYOffset;
          
          if (currentScroll > 100) {
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
          } else {
            header.style.boxShadow = 'none';
          }
          
          lastScroll = currentScroll;
        });
      }
    }
  };

  // ============================================
  // ANIMATIONS
  // ============================================
  const Animations = {
    init: function() {
      // Fade in elements on scroll
      if ('IntersectionObserver' in window) {
        const fadeObserver = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('fade-in');
            }
          });
        }, { threshold: 0.1 });

        document.querySelectorAll('.product-card, .collection-item').forEach(el => {
          fadeObserver.observe(el);
        });
      }
    }
  };

  // ============================================
  // FORM VALIDATION
  // ============================================
  const FormValidation = {
    init: function() {
      document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', (e) => {
          const requiredFields = form.querySelectorAll('[required]');
          let isValid = true;

          requiredFields.forEach(field => {
            if (!field.value.trim()) {
              isValid = false;
              field.style.borderColor = '#ff0000';
            } else {
              field.style.borderColor = '#e5e5e5';
            }
          });

          if (!isValid) {
            e.preventDefault();
            alert('Please fill in all required fields.');
          }
        });
      });
    }
  };

  // ============================================
  // UTILITY FUNCTIONS
  // ============================================
  const Utils = {
    formatMoney: function(amount) {
      return 'LE ' + amount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
    },

    debounce: function(func, wait) {
      let timeout;
      return function executedFunction(...args) {
        const later = () => {
          clearTimeout(timeout);
          func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
      };
    },

    throttle: function(func, limit) {
      let inThrottle;
      return function(...args) {
        if (!inThrottle) {
          func.apply(this, args);
          inThrottle = true;
          setTimeout(() => inThrottle = false, limit);
        }
      };
    }
  };

  // ============================================
  // INITIALIZE ALL MODULES
  // ============================================
  document.addEventListener('DOMContentLoaded', function() {
    Cart.init();
    MobileMenu.init();
    ProductSlider.init();
    QuantitySelector.init();
    VariantSelector.init();
    Search.init();
    SmoothScroll.init();
    LazyLoad.init();
    StickyHeader.init();
    Animations.init();
    FormValidation.init();
  });

  // Expose Cart to global scope for debugging
  window.ModoCart = Cart;
  window.ModoUtils = Utils;

})();
