import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../store';
import { fetchCourses, createCourse, updateCourse, deleteCourse, setSelectedCourse } from '../store/coursesSlice';
import { setSearch, setCategory, setPage } from '../store/uiSlice';

export const CoursesListPage = () => {
  const dispatch = useAppDispatch();
  const { items, totalPages, status, error, selectedCourse } = useAppSelector(state => state.courses);
  const { search, category, page } = useAppSelector(state => state.ui);

  const [formData, setFormData] = useState({ title: '', author: '', category: '', description: '', isPublished: false });

  useEffect(() => {
    dispatch(fetchCourses());
  }, [dispatch, search, category, page]);

  useEffect(() => {
    if (selectedCourse) {
      setFormData({
        title: selectedCourse.title, author: selectedCourse.author,
        category: selectedCourse.category, description: selectedCourse.description,
        isPublished: selectedCourse.isPublished
      });
    } else {
      setFormData({ title: '', author: '', category: '', description: '', isPublished: false });
    }
  }, [selectedCourse]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedCourse) {
      await dispatch(updateCourse({ id: selectedCourse.id, data: formData }));
      dispatch(setSelectedCourse(null));
    } else {
      await dispatch(createCourse(formData));
      setFormData({ title: '', author: '', category: '', description: '', isPublished: false });
    }
  };

  const pageStyle = { fontFamily: "'Courier New', monospace", backgroundColor: '#0a0a0a', padding: '20px', minHeight: '100vh', color: '#00ffcc' };
  const cardStyle = { backgroundColor: '#111', border: '1px solid #333', padding: '20px', marginBottom: '20px' };
  const inputStyle = { width: '100%', padding: '10px', margin: '5px 0 15px', backgroundColor: '#000', color: '#fff', border: '1px solid #333', boxSizing: 'border-box' as const };
  const btnBase = { padding: '8px 16px', backgroundColor: 'transparent', border: '1px solid', cursor: 'pointer', fontWeight: 'bold' };
  
  return (
    <div style={pageStyle}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
        
        <div>
          <div style={cardStyle}>
            <h2>[COURSE_MANAGEMENT_SYSTEM]</h2>
            <p>STATUS: <strong style={{ color: status === 'SUCCESS' ? '#00ffcc' : status === 'ERROR' ? '#ff3366' : '#ffcc00' }}>[{status}]</strong></p>
            {error && <p style={{ color: '#ff3366' }}>ERR: {error}</p>}
          </div>

          <div style={cardStyle}>
            <h3>[FILTERS_&_SEARCH]</h3>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input style={inputStyle} placeholder="Search title or author..." value={search} onChange={e => dispatch(setSearch(e.target.value))} />
              <select style={inputStyle} value={category} onChange={e => dispatch(setCategory(e.target.value))}>
                <option value="All">All Categories</option>
                <option value="Frontend">Frontend</option>
                <option value="Backend">Backend</option>
                <option value="Design">Design</option>
              </select>
            </div>
          </div>

          <div style={cardStyle}>
            <h3>[COURSES_DATABASE]</h3>
            {items.map(course => (
              <div key={course.id} style={{ ...cardStyle, borderColor: '#222', display: 'flex', justifyContent: 'space-between' }}>
                <div>
                  <strong style={{ color: '#fff', fontSize: '18px' }}>{course.title}</strong>
                  <p style={{ color: '#888', margin: '5px 0' }}>By {course.author} | {course.isPublished ? 'PUBLISHED' : 'DRAFT'}</p>
                  <span style={{ fontSize: '12px', color: '#ffcc00', border: '1px solid #ffcc00', padding: '2px 6px' }}>{course.category}</span>
                </div>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <button style={{ ...btnBase, color: '#aaa', borderColor: '#555' }} onClick={() => dispatch(setSelectedCourse(course))}>EDIT</button>
                  <button style={{ ...btnBase, color: '#ff3366', borderColor: '#ff3366' }} onClick={() => dispatch(deleteCourse(course.id))}>DEL</button>
                </div>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#aaa' }}>
               <span>PAGE: {page} / {totalPages}</span>
               <div>
                 <button style={{ ...btnBase, color: '#aaa', borderColor: '#555', marginRight: '10px' }} disabled={page === 1} onClick={() => dispatch(setPage(page - 1))}>PREV</button>
                 <button style={{ ...btnBase, color: '#aaa', borderColor: '#555' }} disabled={page === totalPages} onClick={() => dispatch(setPage(page + 1))}>NEXT</button>
               </div>
            </div>
          </div>
        </div>

        <div style={cardStyle}>
          <h3>{selectedCourse ? '[EDIT_COURSE]' : '[NEW_COURSE]'}</h3>
          <form onSubmit={handleSubmit}>
            <label>TITLE</label>
            <input required style={inputStyle} value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
            <label>AUTHOR</label>
            <input required style={inputStyle} value={formData.author} onChange={e => setFormData({...formData, author: e.target.value})} />
            <label>CATEGORY</label>
            <select style={inputStyle} value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
              <option value="">Select...</option>
              <option value="Frontend">Frontend</option>
              <option value="Backend">Backend</option>
              <option value="Design">Design</option>
            </select>
            <label>DESCRIPTION</label>
            <textarea style={{...inputStyle, height: '80px'}} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
            
            <label style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', color: '#fff' }}>
              <input type="checkbox" checked={formData.isPublished} onChange={e => setFormData({...formData, isPublished: e.target.checked})} />
              IS_PUBLISHED
            </label>

            <button type="submit" style={{ ...btnBase, width: '100%', color: '#00ffcc', borderColor: '#00ffcc', marginBottom: '10px' }}>EXECUTE</button>
            <button type="button" style={{ ...btnBase, width: '100%', color: '#aaa', borderColor: '#555' }} onClick={() => dispatch(setSelectedCourse(null))}>ABORT</button>
          </form>
        </div>

      </div>
    </div>
  );
};