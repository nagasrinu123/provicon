import React from 'react';
import { Link } from 'react-router-dom';

function AddService() {
    return (
        <div className="parent">
            <div>
                <h1 style={{ textAlign: 'center', marginBottom: 20 }}>Add New Service</h1>

                <div style={{ marginBottom: 30, width: 600, margin: 'auto' }}>
                    <form  style={{backgroundColor: '#f9f9f9',padding: 20, borderRadius: 8, boxShadow: '0 0 10px rgba(0,0,0,0.1)', textAlign: 'left'  }} >
                        <label htmlFor="id" style={{ display: 'block', marginBottom: 4 }}>
                            Service Code:
                        </label>
                        <input  type="number"   id="id" name="id"
                            style={{
                                width: '100%',
                                padding: 10,
                                borderRadius: 6,
                                border: '1px solid #ccc',
                                marginBottom: 15
                            }}
                        />

                        <label htmlFor="name" style={{ display: 'block', marginBottom: 4 }}>
                            Service Name:
                        </label>
                        <input   type="text"  id="name"  name="name"
                            style={{
                                width: '100%',
                                padding: 10,
                                borderRadius: 6,
                                border: '1px solid #ccc',
                                marginBottom: 15
                            }}
                        />

                        <label htmlFor="cost" style={{ display: 'block', marginBottom: 4 }}>
                            Rate:
                        </label>
                        <input   type="number"  id="cost"  name="cost"
                            style={{
                                width: '100%',
                                padding: 10,
                                borderRadius: 6,
                                border: '1px solid #ccc',
                                marginBottom: 20
                            }}
                        />

                        <div style={{ display: 'flex', gap: 10 }}>
                            <button 
                                style={{
                                    padding: '8px 16px',
                                    borderRadius: 6,
                                    backgroundColor: 'aquamarine',
                                    border: 'none',
                                    cursor: 'pointer'
                                }}
                            >
                                <Link style={{ textDecoration: 'none', color: 'black' }}>
                                    Save
                                </Link>
                            </button>

                            <button 
                                style={{
                                    padding: '8px 16px',
                                    borderRadius: 6,
                                    backgroundColor: '#de5b5b',
                                    border: 'none',
                                    cursor: 'pointer'
                                }}
                            >
                                <Link 
                                    to="/" 
                                    style={{ textDecoration: 'none', color: 'white' }}
                                >
                                    Back
                                </Link>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default AddService;
