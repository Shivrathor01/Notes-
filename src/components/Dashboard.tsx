import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Settings, 
  LogOut, 
  FileText, 
  Trash2, 
  ChevronLeft, 
  Save,
  Loader2
} from 'lucide-react';
import { Note } from '../types';

const MOCK_NOTES: Note[] = [
  {
    id: 1,
    user_id: 1,
    title: "Project Ideas",
    content: "1. Build a Notes SaaS\n2. Learn FastAPI\n3. Master Tailwind CSS",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 2,
    user_id: 1,
    title: "Meeting Notes - Q3 Planning",
    content: "Discussed the roadmap for Q3. Key focus areas:\n- User retention\n- Performance optimization\n- New integration features",
    created_at: new Date(Date.now() - 86400000).toISOString(),
    updated_at: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 3,
    user_id: 1,
    title: "Grocery List",
    content: "- Milk\n- Eggs\n- Bread\n- Coffee beans (important!)",
    created_at: new Date(Date.now() - 172800000).toISOString(),
    updated_at: new Date(Date.now() - 172800000).toISOString(),
  }
];

export default function Dashboard() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [activeNote, setActiveNote] = useState<Note | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // Form state for the editor
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  // Fetch notes on component mount
  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = () => {
    setIsLoading(true);
    // Simulate network delay
    setTimeout(() => {
      setNotes(MOCK_NOTES);
      setIsLoading(false);
    }, 600);
  };

  const handleCreateNew = () => {
    setActiveNote(null);
    setEditTitle('');
    setEditContent('');
    setIsEditing(true);
  };

  const handleEditNote = (note: Note) => {
    setActiveNote(note);
    setEditTitle(note.title);
    setEditContent(note.content);
    setIsEditing(true);
  };

  const handleSaveNote = () => {
    if (!editTitle.trim()) {
      alert('Title is required');
      return;
    }

    setIsSaving(true);
    
    // Simulate network delay
    setTimeout(() => {
      const now = new Date().toISOString();
      
      if (activeNote) {
        // Update existing note
        const updatedNote = {
          ...activeNote,
          title: editTitle,
          content: editContent,
          updated_at: now
        };
        setNotes(notes.map(n => n.id === activeNote.id ? updatedNote : n));
      } else {
        // Create new note
        const newNote: Note = {
          id: Date.now(),
          user_id: 1,
          title: editTitle,
          content: editContent,
          created_at: now,
          updated_at: now
        };
        setNotes([newNote, ...notes]);
      }
      
      setIsEditing(false);
      setActiveNote(null);
      setIsSaving(false);
    }, 400);
  };

  const handleDeleteNote = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm('Are you sure you want to delete this note?')) return;

    setNotes(notes.filter(n => n.id !== id));
    if (activeNote?.id === id) {
      setIsEditing(false);
      setActiveNote(null);
    }
  };

  const filteredNotes = notes.filter(note => 
    note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    note.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric'
    });
  };

  return (
    <div className="flex h-screen bg-stone-50 text-stone-900 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-stone-200 flex flex-col hidden md:flex">
        <div className="p-6">
          <h1 className="text-xl font-bold tracking-tight text-stone-900 flex items-center gap-2">
            <div className="w-8 h-8 bg-stone-900 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            Notes SaaS
          </h1>
        </div>
        
        <nav className="flex-1 px-4 space-y-1">
          <button className="w-full flex items-center gap-3 px-3 py-2 bg-stone-100 text-stone-900 rounded-md font-medium text-sm">
            <FileText className="w-4 h-4" />
            All Notes
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2 text-stone-600 hover:bg-stone-50 hover:text-stone-900 rounded-md font-medium text-sm transition-colors">
            <Trash2 className="w-4 h-4" />
            Trash
          </button>
        </nav>

        <div className="p-4 border-t border-stone-200 space-y-1">
          <button className="w-full flex items-center gap-3 px-3 py-2 text-stone-600 hover:bg-stone-50 hover:text-stone-900 rounded-md font-medium text-sm transition-colors">
            <Settings className="w-4 h-4" />
            Settings
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2 text-stone-600 hover:bg-stone-50 hover:text-stone-900 rounded-md font-medium text-sm transition-colors">
            <LogOut className="w-4 h-4" />
            Log out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-stone-200 flex items-center justify-between px-6 shrink-0">
          {!isEditing ? (
            <>
              <div className="relative w-full max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                <input
                  type="text"
                  placeholder="Search notes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-stone-100 border-transparent rounded-full text-sm focus:bg-white focus:border-stone-300 focus:ring-2 focus:ring-stone-200 transition-all outline-none"
                />
              </div>
              <button
                onClick={handleCreateNew}
                className="ml-4 flex items-center gap-2 bg-stone-900 hover:bg-stone-800 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">New Note</span>
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setIsEditing(false)}
                className="flex items-center gap-2 text-stone-600 hover:text-stone-900 transition-colors text-sm font-medium"
              >
                <ChevronLeft className="w-4 h-4" />
                Back to Notes
              </button>
              <button
                onClick={handleSaveNote}
                disabled={isSaving}
                className="flex items-center gap-2 bg-stone-900 hover:bg-stone-800 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors disabled:opacity-50"
              >
                {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                Save Note
              </button>
            </>
          )}
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-auto p-6">
          {isEditing ? (
            /* Editor View */
            <div className="max-w-3xl mx-auto h-full flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-300">
              <input
                type="text"
                placeholder="Note Title"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="w-full text-4xl font-bold text-stone-900 placeholder-stone-300 bg-transparent border-none outline-none py-4 focus:ring-0"
              />
              <textarea
                placeholder="Start typing your note here..."
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                className="flex-1 w-full resize-none text-lg text-stone-700 placeholder-stone-400 bg-transparent border-none outline-none py-4 focus:ring-0 leading-relaxed"
              />
            </div>
          ) : (
            /* Grid View */
            <div className="max-w-7xl mx-auto">
              {isLoading ? (
                <div className="flex flex-col items-center justify-center h-64 text-stone-400">
                  <Loader2 className="w-8 h-8 animate-spin mb-4" />
                  <p>Loading your notes...</p>
                </div>
              ) : filteredNotes.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 text-stone-400 text-center">
                  <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mb-4">
                    <FileText className="w-8 h-8 text-stone-300" />
                  </div>
                  <p className="text-lg font-medium text-stone-600">No notes found</p>
                  <p className="text-sm mt-1">Create your first note to get started.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredNotes.map((note) => (
                    <div
                      key={note.id}
                      onClick={() => handleEditNote(note)}
                      className="group bg-white border border-stone-200 rounded-2xl p-5 hover:shadow-md hover:border-stone-300 transition-all cursor-pointer flex flex-col h-64 relative"
                    >
                      <h3 className="font-semibold text-stone-900 text-lg mb-2 line-clamp-1">
                        {note.title}
                      </h3>
                      <p className="text-stone-500 text-sm line-clamp-6 flex-1 whitespace-pre-wrap">
                        {note.content}
                      </p>
                      <div className="mt-4 pt-4 border-t border-stone-100 flex items-center justify-between text-xs text-stone-400">
                        <span>{formatDate(note.updated_at || note.created_at)}</span>
                        <button 
                          onClick={(e) => handleDeleteNote(note.id, e)}
                          className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-red-50 hover:text-red-600 rounded-md transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
