import React from 'react';
import { Link } from 'react-router-dom';
import './Demo.css';

function ServiceTable() {
    return (
        <div className="parent">
            <div>
                <h1 style={{ textAlign: 'center', marginBottom: 20 }}>Services We Provide</h1>

                <div className="actions" style={{ marginLeft: 20, display: 'flex' }}>
                    <button 
                        style={{
                            padding: '8px 16px',
                            backgroundColor: '#00c2ff',
                            borderRadius: 6,
                            border: 'none',
                            cursor: 'pointer'
                        }}
                    >
                        <Link  to="/create" 
                            style={{ 
                                textDecoration: 'none', 
                                color: 'white', 
                                fontWeight: 'bold' }} >
                            Add New Service
                        </Link>
                    </button>
                </div>

                <div style={{ margin: 'auto', display: 'flex', justifyContent: 'center' }}>
                    <table  style={{ 
                            borderCollapse: 'collapse',
                            width: '80%',
                            backgroundColor: '#f9f9f9',
                            marginTop: 20,
                            borderRadius: 8,
                            overflow: 'hidden' }} >
                        <thead style={{ backgroundColor: '#2f80ed', color: 'white' }}>
                            <tr>
                                <th style={{ padding: 12 }}>Service Code</th>
                                <th style={{ padding: 12 }}>Service Name</th>
                                <th style={{ padding: 12 }}>Rate</th>
                                <th style={{ padding: 12 }}>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr style={{ textAlign: 'center' }}>
                                <td style={{ padding: 10 }}>1</td>
                                <td style={{ padding: 10 }}>General checkup</td>
                                <td style={{ padding: 10 }}>500</td>
                                <td style={{ padding: 10, display: 'flex', gap: 10, justifyContent: 'center' }}>
                                    <button   style={{
                                            padding: '6px 12px',
                                            backgroundColor: '#56ccf2',
                                            borderRadius: 6,
                                            border: 'none',
                                            cursor: 'pointer'  }} >
                                        <Link 
                                            to="/update/serviceid" 
                                            style={{ textDecoration: 'none', color: 'white' }}
                                        >
                                            Update
                                        </Link>
                                    </button>

                                    <button 
                                        style={{
                                            padding: '6px 12px',
                                            backgroundColor: '#eb5757',
                                            borderRadius: 6,
                                            border: 'none',
                                            cursor: 'pointer',
                                            color: 'white'
                                        }}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        </tbody>

                    </table>
                </div>
            </div>
        </div>
    );
}

export default ServiceTable;
