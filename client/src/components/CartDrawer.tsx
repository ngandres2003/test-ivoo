import React from 'react';
import type { CartItem } from '../types/ecommerce';

interface CartDrawerProps {
    isOpen: boolean;
    onClose: () => void;
    cart: CartItem[];
    total: number;
    onRemove: (id: string) => void;
    onUpdateQty: (id: string, qty: number) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ 
    isOpen, onClose, cart, total, onRemove, onUpdateQty 
}) => {
    if (!isOpen) return null;

    return (
        <div style={{
            position: 'fixed', right: 0, top: 0, height: '100%', width: '350px',
            backgroundColor: 'white', boxShadow: '-2px 0 5px rgba(0,0,0,0.2)',
            padding: '20px', zIndex: 1000, overflowY: 'auto'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <h2>Tu Carrito</h2>
                <button onClick={onClose}>Cerrar</button>
            </div>
            {cart.length === 0 ? (
                <p>El carrito está vacío</p>
            ) : (
                <>
                    {cart.map(item => (
                        <div key={item.id} style={{ borderBottom: '1px solid #eee', padding: '10px 0' }}>
                            <h4>{item.name}</h4>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span>${(item.price / 100).toFixed(2)} x {item.quantity}</span>
                                <div>
                                    <button onClick={() => onUpdateQty(item.id, item.quantity - 1)}>-</button>
                                    <button onClick={() => onUpdateQty(item.id, item.quantity + 1)}>+</button>
                                    <button onClick={() => onRemove(item.id)} style={{ color: 'red', marginLeft: '5px' }}>Eliminar</button>
                                </div>
                            </div>
                        </div>
                    ))}
                    <div style={{ marginTop: '20px', textAlign: 'right' }}>
                        <h3>Total: ${(total / 100).toFixed(2)}</h3>
                        <button style={{ width: '100%', padding: '12px', backgroundColor: '#27ae60', color: 'white', border: 'none', borderRadius: '4px' }}>
                            Confirmar Pedido
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};
