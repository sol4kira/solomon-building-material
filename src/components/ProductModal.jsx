import React, { useState, useEffect } from 'react';
import { X, Phone, Check, ZoomIn } from 'lucide-react';
import { businessInfo } from '../data/businessInfo';
import ImageWithFallback from './ImageWithFallback';
import { useLanguage } from '../context/LanguageContext';
import { productCategories } from '../data/categories';

export default function ProductModal({ product, initialOptionId, onClose }) {
  const { language, t } = useLanguage();
  const [prevProduct, setPrevProduct] = useState(product);
  const [selectedOptionId, setSelectedOptionId] = useState(
    initialOptionId || product?.options?.[0]?.id || null
  );
  const [showImageLightbox, setShowImageLightbox] = useState(false);

  // Sync state if product changes (React state-during-render pattern)
  if (product !== prevProduct) {
    setPrevProduct(product);
    setSelectedOptionId(initialOptionId || product?.options?.[0]?.id || null);
    setShowImageLightbox(false);
  }

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (showImageLightbox) {
          setShowImageLightbox(false);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [onClose, showImageLightbox]);

  if (!product) return null;

  const hasOptions = Array.isArray(product.options) && product.options.length > 0;
  const activeOption = hasOptions
    ? (product.options.find((opt) => opt.id === selectedOptionId) || product.options[0])
    : null;

  const productName = typeof product.name === 'object' 
    ? product.name[language] 
    : product.name;

  const productDescription = typeof product.description === 'object' 
    ? product.description[language] 
    : product.description;

  const optionName = activeOption 
    ? (typeof activeOption.name === 'object' ? activeOption.name[language] : activeOption.name)
    : '';

  const optionDescription = activeOption 
    ? (typeof activeOption.description === 'object' ? activeOption.description[language] : activeOption.description)
    : '';

  const currentImage = activeOption?.image || product.image;
  const currentTitle = activeOption ? optionName : productName;
  const currentDescription = activeOption ? optionDescription : productDescription;

  const categoryObj = productCategories.find(
    (c) => c.id === product.categoryId || c.slug === product.categoryId
  );
  const categoryName = categoryObj 
    ? categoryObj.name[language] 
    : (typeof product.category === 'object' ? product.category[language] : (product.category || ''));

  return (
    <>
      <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <button 
            className="modal-close-btn" 
            onClick={onClose} 
            aria-label={t('common.modalClose')}
          >
            <X size={20} />
          </button>

          <div className="modal-grid">
            {/* Modal Left: Product / Option Image (Clickable to open centered image modal) */}
            <div 
              className="modal-media modal-media-clickable" 
              onClick={() => setShowImageLightbox(true)}
              title={t('common.viewFullImage')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setShowImageLightbox(true);
                }
              }}
              aria-label={`${currentTitle} - ${t('common.viewFullImage')}`}
            >
              <ImageWithFallback
                key={currentImage} // Force clean transition when image changes
                src={currentImage}
                alt={currentTitle}
                className="product-modal-image"
                fallbackText={categoryName}
                style={{ width: '100%', height: '100%', maxHeight: '360px', objectFit: 'contain' }}
              />
              <span className="modal-media-zoom-hint" aria-hidden="true">
                <ZoomIn size={13} />
                <span>{t('common.viewFullImage')}</span>
              </span>
            </div>

            {/* Modal Right: Details & Options */}
            <div className="modal-body">
              <div>
                <h2 id="modal-title" style={{ fontSize: '1.4rem', marginBottom: '0.35rem', lineHeight: '1.25' }}>
                  {currentTitle}
                </h2>
                {hasOptions && activeOption && (
                  <div className="modal-parent-name">
                    {t('common.modalPartOf', { name: productName })}
                  </div>
                )}
              </div>

              {/* Options Selector */}
              {hasOptions && (
                <div className="modal-options-container">
                  <div className="modal-options-header">
                    <span className="modal-options-label">
                      {t('common.modalOptionsLabel', { count: product.options.length })}
                    </span>
                  </div>
                  <div className="modal-options-list">
                    {product.options.map((option) => {
                      const isSelected = option.id === activeOption.id;
                      const optName = typeof option.name === 'object' ? option.name[language] : option.name;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          className={`modal-option-chip ${isSelected ? 'active' : ''}`}
                          onClick={() => setSelectedOptionId(option.id)}
                          aria-pressed={isSelected}
                        >
                          <img 
                            src={option.image} 
                            alt="" 
                            aria-hidden="true"
                            className="modal-option-thumb" 
                          />
                          <span className="modal-option-name">{optName}</span>
                          {isSelected && (
                            <span className="modal-option-check" aria-hidden="true">
                              <Check size={14} />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Option or Product Description */}
              <p style={{ fontSize: '0.9375rem', lineHeight: '1.65', color: 'var(--color-text-secondary)' }}>
                {currentDescription}
              </p>

              {/* Direct Call Button (Single Primary Contact) */}
              <div className="modal-call-actions">
                <a 
                  href={`tel:${businessInfo.phone}`}
                  className="btn btn-primary"
                >
                  <Phone size={15} /> {t('nav.callNumber', { number: businessInfo.phoneDisplay })}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Centered Image Lightbox Modal */}
      {showImageLightbox && (
        <div 
          className="image-lightbox-overlay" 
          onClick={() => setShowImageLightbox(false)}
          role="dialog"
          aria-modal="true"
          aria-label={currentTitle}
        >
          <div className="image-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button 
              type="button" 
              className="image-lightbox-close" 
              onClick={() => setShowImageLightbox(false)} 
              aria-label={t('common.modalClose')}
            >
              <X size={20} />
            </button>
            <div className="image-lightbox-media">
              <img 
                src={currentImage} 
                alt={currentTitle} 
                className="image-lightbox-img" 
              />
            </div>
            {currentTitle && (
              <div className="image-lightbox-caption">
                {currentTitle}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
