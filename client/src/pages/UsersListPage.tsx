import React from 'react';
import { useUsers } from '../hooks/useUsers';
import { useState, useEffect } from 'react';
import type { User } from '../types/user.types';

export const UsersListPage = () => {
  const { state, dispatch, actions } = useUsers();
  const { data, ui, status } = state;
  
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', department: '' });

  useEffect(() => {
    if (ui.selectedUser) {
      setFormData({
        firstName: ui.selectedUser.firstName,
        lastName: ui.selectedUser.lastName,
        email: ui.selectedUser.email,
        department: ui.selectedUser.department || ''
      });
    } else {
      setFormData({ firstName: '', lastName: '', email: '', department: '' });
    }
  }, [ui.selectedUser]);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (ui.selectedUser) {
      await actions.updateUser(ui.selectedUser.id, formData);
    } else {
      await actions.createUser(formData);
      setFormData({ firstName: '', lastName: '', email: '', department: '' });
    }
  };

  const handleCancel = () => {
    dispatch({ type: 'SET_SELECTED_USER', payload: null });
    setFormData({ firstName: '', lastName: '', email: '', department: '' });
  };

  const pageStyle = { 
    fontFamily: "'Courier New', Courier, monospace",
    backgroundColor: '#0a0a0a',
    padding: '20px', 
    minHeight: '100vh', 
    color: '#00ffcc'
  };
  
  const cardStyle = { 
    backgroundColor: '#111', 
    border: '1px solid #333', 
    borderRadius: '4px', 
    padding: '20px', 
    marginBottom: '20px' 
  };
  
  const userCardStyle = { 
    ...cardStyle, 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    borderColor: '#222'
  };
  
  const inputStyle = { 
    width: '100%', 
    padding: '10px', 
    margin: '5px 0 15px', 
    backgroundColor: '#000', 
    color: '#fff', 
    border: '1px solid #333', 
    borderRadius: '2px', 
    boxSizing: 'border-box' as const,
    fontFamily: 'inherit'
  };
  
  const btnBase = { 
    padding: '8px 16px', 
    backgroundColor: 'transparent', 
    border: '1px solid', 
    borderRadius: '2px', 
    cursor: 'pointer', 
    fontWeight: 'bold',
    fontFamily: 'inherit',
    textTransform: 'uppercase' as const
  };
  
  const btnPrimary = { ...btnBase, borderColor: '#00ffcc', color: '#00ffcc' };
  const btnDanger = { ...btnBase, borderColor: '#ff3366', color: '#ff3366' };
  const btnSecondary = { ...btnBase, borderColor: '#555', color: '#aaa' };

  return (
    <div style={pageStyle}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>

        <div>
          <div style={cardStyle}>
            <h2 style={{ letterSpacing: '2px', marginTop: 0 }}>[SYSTEM_ACCESS_TERMINAL]</h2>
            <div style={{ marginTop: '10px', fontSize: '14px', color: '#aaa' }}>
              SYSTEM HEALTH: 
              <strong style={{ 
                color: status.requestStatus === 'SUCCESS' ? '#00ffcc' : status.requestStatus === 'ERROR' ? '#ff3366' : '#ffcc00',
                marginLeft: '10px'
              }}>
                [{status.requestStatus}]
              </strong>
              {status.error && <p style={{ color: '#ff3366' }}>ERR: {status.error}</p>}
            </div>
          </div>

          <div style={cardStyle}>
            <h3 style={{ color: '#aaa' }}>[SEARCH_DATABASE]</h3>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input 
                style={{...inputStyle, marginBottom: 0}}
                placeholder="Query: name / email / role..." 
                value={ui.search}
                onChange={(e) => dispatch({ type: 'SET_SEARCH', payload: e.target.value })}
              />
              <button style={btnSecondary} onClick={() => dispatch({ type: 'SET_SEARCH', payload: '' })}>RESET</button>
            </div>
          </div>

          <div style={cardStyle}>
            <h3 style={{ color: '#aaa' }}>[USER_RECORDS] {status.loading && <small style={{color: '#ffcc00'}}> (processing...)</small>}</h3>
            {data.users.length === 0 && !status.loading && <p style={{ color: '#555' }}>[NO_RECORDS_FOUND]</p>}
            
            {data.users.map((user: User) => (
              <div key={user.id} style={userCardStyle}>
                <div>
                  <strong style={{ color: '#fff', fontSize: '18px' }}>{user.firstName} {user.lastName}</strong>
                  <p style={{ margin: '5px 0', color: '#888' }}>{user.email}</p>
                  <span style={{ fontSize: '12px', padding: '2px 6px', border: '1px solid #ffcc00', color: '#ffcc00' }}>
                    {user.department || 'UNDEFINED'}
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button style={btnSecondary} onClick={() => dispatch({ type: 'SET_SELECTED_USER', payload: user })}>EDIT</button>
                  <button style={btnDanger} onClick={() => actions.deleteUser(user.id)}>TERMINATE</button>
                </div>
              </div>
            ))}
          </div>

          <div style={{...cardStyle, display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#aaa'}}>
            <span>PAGE: {ui.page} / {data.totalPages}</span>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button style={btnSecondary} disabled={ui.page === 1} onClick={() => dispatch({ type: 'SET_PAGE', payload: ui.page - 1 })}>&lt; PREV</button>
              <button style={btnSecondary} disabled={ui.page === data.totalPages} onClick={() => dispatch({ type: 'SET_PAGE', payload: ui.page + 1 })}>NEXT &gt;</button>
            </div>
          </div>
        </div>

        <div>
          <div style={cardStyle}>
            <h3 style={{ color: '#aaa', marginTop: 0 }}>
              {ui.selectedUser ? '[EDIT_RECORD_MODE]' : '[NEW_RECORD_MODE]'}
            </h3>
            <form onSubmit={handleFormSubmit}>
              <label style={{ color: '#888', fontSize: '12px' }}>FIRST_NAME</label>
              <input required style={inputStyle} value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} />
              
              <label style={{ color: '#888', fontSize: '12px' }}>LAST_NAME</label>
              <input required style={inputStyle} value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} />
              
              <label style={{ color: '#888', fontSize: '12px' }}>CONTACT_EMAIL</label>
              <input required type="email" style={inputStyle} value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
              
              <label style={{ color: '#888', fontSize: '12px' }}>ROLE_ASSIGNMENT</label>
              <input style={inputStyle} value={formData.department} onChange={e => setFormData({...formData, department: e.target.value})} />
              
              <div style={{ display: 'flex', gap: '10px', flexDirection: 'column' }}>
                <button type="submit" style={btnPrimary}>{ui.selectedUser ? 'EXECUTE_UPDATE' : 'EXECUTE_CREATE'}</button>
                <button type="button" style={btnSecondary} onClick={handleCancel}>ABORT_OPERATION</button>
              </div>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
};