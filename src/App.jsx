import React, { useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'
import NoteCard from './NoteCard'
import useLocalStorage from './useLocalStorage.jsx'

function App() {
    const [notes, setNotes] = useLocalStorage('notes', [])
    const [query, setQuery] = useState('')
    const [editingNote, setEditingNote] = useState(null)
    const [toastMsg, setToastMsg] = useState('')

    useEffect(() => {
        if (!window.bootstrap) return
        const toastEl = document.getElementById('appToast')
        if (toastEl && toastMsg) {
            const toast = new window.bootstrap.Toast(toastEl)
            toast.show()
        }
    }, [toastMsg])

    function openNew() {
        setEditingNote({ id: uuidv4(), title: '', content: '', tags: [], pinned: false, createdAt: Date.now() })
        const modal = new window.bootstrap.Modal(document.getElementById('noteModal'))
        modal.show()
    }

    function openEdit(note) {
        setEditingNote(note)
        const modal = new window.bootstrap.Modal(document.getElementById('noteModal'))
        modal.show()
    }

    function saveNote(note) {
        setNotes(prev => {
            const exists = prev.find(n => n.id === note.id)
            if (exists) {
                return prev.map(n => n.id === note.id ? note : n)
            }
            return [note, ...prev]
        })
        setToastMsg('Note saved successfully!')
        const modal = window.bootstrap.Modal.getInstance(document.getElementById('noteModal'))
        if (modal) modal.hide()
    }

    function deleteNote(id) {
        setNotes(prev => prev.filter(n => n.id !== id))
        setToastMsg('Note deleted')
    }

    function togglePin(id) {
        setNotes(prev => prev.map(n => n.id === id ? { ...n, pinned: !n.pinned } : n))
    }

    const filtered = notes
        .filter(n => n.title.toLowerCase().includes(query.toLowerCase()) || n.content.toLowerCase().includes(query.toLowerCase()))
        .sort((a, b) => {
            if (a.pinned && !b.pinned) return -1
            if (!a.pinned && b.pinned) return 1
            return b.createdAt - a.createdAt
        })

    return (
        <div className="container py-4">
            <header className="d-flex justify-content-between align-items-center mb-4">
                <h1 className="h4">Notes</h1>
                <button className="btn btn-outline-light" onClick={openNew}><i className="bi bi-plus-lg"></i> New</button>
            </header>

            <input className="form-control bg-dark text-light mb-3" placeholder="Search notes..." value={query} onChange={e => setQuery(e.target.value)} />

            <div className="row g-3">
                {filtered.map(note => (
                    <div className="col-12 col-md-6 col-lg-4" key={note.id}>
                        <NoteCard note={note} onEdit={() => openEdit(note)} onDelete={() => deleteNote(note.id)} onTogglePin={() => togglePin(note.id)} />
                    </div>
                ))}
            </div>

            {/* Modal */}
            <div className="modal fade" id="noteModal" tabIndex="-1">
                <div className="modal-dialog modal-lg modal-dialog-centered">
                    <div className="modal-content bg-dark text-light">
                        <div className="modal-header">
                            <h5 className="modal-title">{editingNote ? 'Edit Note' : 'New Note'}</h5>
                            <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                        </div>
                        <div className="modal-body">
                            {editingNote && (
                                <Editor note={editingNote} setNote={setEditingNote} onSave={saveNote} />
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Toast */}
            <div className="position-fixed bottom-0 end-0 p-3">
                <div id="appToast" className="toast text-bg-dark border-light" role="alert">
                    <div className="d-flex">
                        <div className="toast-body">{toastMsg}</div>
                        <button type="button" className="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
                    </div>
                </div>
            </div>
        </div>
    )
}

function Editor({ note, setNote, onSave }) {
    return (
        <div>
            <input className="form-control bg-dark text-light mb-2" placeholder="Title" value={note.title} onChange={e => setNote({ ...note, title: e.target.value })} />
            <textarea className="form-control bg-dark text-light mb-2" rows="6" placeholder="Content" value={note.content} onChange={e => setNote({ ...note, content: e.target.value })} />
            <div className="text-end">
                <button className="btn btn-outline-light" onClick={() => onSave(note)}><i className="bi bi-save"></i> Save</button>
            </div>
        </div>
    )
}

export default App
