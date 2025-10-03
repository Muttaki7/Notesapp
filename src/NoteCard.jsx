import React from 'react'

export default function NoteCard({ note, onEdit, onDelete, onTogglePin }) {
    return (
        <div className="card bg-dark text-light h-100">
            <div className="card-body d-flex flex-column">
                <div className="d-flex justify-content-between">
                    <h5 className="card-title">{note.title || 'Untitled'}</h5>
                    <div>
                        <button className="btn btn-sm btn-outline-light me-1" onClick={onTogglePin}><i className="bi bi-pin-angle"></i></button>
                        <button className="btn btn-sm btn-outline-light me-1" onClick={onEdit}><i className="bi bi-pencil"></i></button>
                        <button className="btn btn-sm btn-outline-danger" onClick={onDelete}><i className="bi bi-trash"></i></button>
                    </div>
                </div>
                <p className="card-text flex-grow-1">{note.content}</p>
                <small className="text-muted">{new Date(note.createdAt).toLocaleString()}</small>
            </div>
        </div>
    )
}
