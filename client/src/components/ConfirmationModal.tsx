import React from 'react';
import type { Product } from '../types/ecommerce';
import './ConfirmationModal.css';

interface ConfirmationModalProps {
  product: Product | null;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmationModal: React.FC<ConfirmationModalProps> = ({ product, onConfirm, onCancel }) => {
  if (!product) return null;

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h3>¿Añadir al carrito?</h3>
        <p>¿Deseas agregar <strong>{product.name}</strong> a tu lista de compras?</p>
        
        <div className="modal-actions">
          <button className="btn-cancel" onClick={onCancel}>
            Cancelar
          </button>
          <button className="btn-confirm" onClick={onConfirm}>
            Sí, agregar
          </button>
        </div>
      </div>
    </div>
  );
};
