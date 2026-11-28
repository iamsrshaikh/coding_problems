import React, { useEffect, useRef, useState } from "react";
import { MdModeEditOutline, MdDelete } from "react-icons/md";

import styles from "./NotesEditor.module.css";
import { saveNote } from "./service";

const createEmptyNote = () => ({
  id: crypto.randomUUID(),
  title: "",
  content: "",
});

const getSavedNote = () => {
  try {
    return JSON.parse(localStorage.getItem("savedNote"));
  } catch {
    return null;
  }
};

const getAllSavedNotes = () => {
  try {
    return JSON.parse(localStorage.getItem("savedAllNotes")) ?? [];
  } catch {
    return [];
  }
};

const NotesEditor = () => {
  const [initialData] = useState(getSavedNote);

  const [note, setNote] = useState(
    () => initialData?.data ?? createEmptyNote(),
  );
  const [allNotes, setAllNotes] = useState(getAllSavedNotes);
  const [saveStatus, setSaveStatus] = useState("Saved");
  const [lastSaved, setLastSaved] = useState(initialData?.savedAt ?? null);
  const [retryCount, setRetryCount] = useState(0);
  const [openId, setOpenId] = useState(null);

  const versionRef = useRef(0);

  const handleChange = (e) => {
    const { value, name } = e.target;

    versionRef.current += 1;

    setNote((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRetry = () => {
    if (saveStatus !== "Save failed") return;

    setSaveStatus("Unsaved changes");
    setRetryCount((prev) => prev + 1);
  };

  useEffect(() => {
    if (versionRef.current === 0) return;

    const currentVersion = versionRef.current;
    let isCancelled = false;

    const handleSave = async () => {
      try {
        setSaveStatus("Saving...");

        const response = await saveNote(note);

        if (isCancelled || currentVersion !== versionRef.current) return;

        localStorage.setItem("savedNote", JSON.stringify(response));
        setLastSaved(response.savedAt);
        setSaveStatus("Saved");
      } catch {
        if (!isCancelled && currentVersion === versionRef.current) {
          setSaveStatus("Save failed");
        }
      }
    };

    const timer = setTimeout(handleSave, 1000);

    return () => {
      clearTimeout(timer);
      isCancelled = true;
    };
  }, [note, retryCount]);

  useEffect(() => {
    localStorage.setItem("savedAllNotes", JSON.stringify(allNotes));
  }, [allNotes]);

  const handleSaveNotes = () => {
    setAllNotes((prev) => {
      const isDuplicate = prev.some((item) => item.id === note.id);

      if (isDuplicate) {
        return prev.map((item) => (item.id === note.id ? note : item));
      }

      return [...prev, note];
    });

    versionRef.current += 1;
    setNote(createEmptyNote());
    setLastSaved(null);
    setSaveStatus("Unsaved changes");
  };

  const handleDeleteNote = (id) => {
    setAllNotes((prev) => {
      return prev.filter((item) => item.id !== id);
    });

    if (note.id === id) {
      versionRef.current += 1;

      setNote(createEmptyNote());
      setLastSaved(null);
      setSaveStatus("Unsaved changes");
    }
  };

  const handleEditNote = (id) => {
    const getNote = allNotes.find((item) => item.id === id);

    if (!getNote) return;

    versionRef.current += 1;

    setNote({ ...getNote });
    setLastSaved(null);
    setSaveStatus("Unsaved changes");
  };

  const toggleItem = (index) => {
    setOpenId((prev) => prev === index ? null : index);
  };

  return (
    <div className={styles.notesContainer}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2>My Notes</h2>

          <span
            className={styles.status}
            data-status={saveStatus}
            role="status"
          >
            {saveStatus}
          </span>
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="note-title">Title</label>

          <input
            id="note-title"
            name="title"
            value={note.title}
            onChange={handleChange}
            placeholder="Enter note title..."
          />
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="note-content">Notes</label>

          <textarea
            id="note-content"
            name="content"
            value={note.content}
            onChange={handleChange}
            placeholder="Start writing..."
            rows={10}
          />
        </div>

        <div className={styles.footer}>
          <span>{note.content.length} characters</span>

          <button className={styles.retryButton} onClick={handleSaveNotes}>
            Save Note
          </button>

          <span>
            Last saved:{" "}
            {lastSaved ? new Date(lastSaved).toLocaleTimeString() : "Never"}
          </span>
        </div>

        {saveStatus === "Save failed" && (
          <button
            className={styles.retryButton}
            onClick={handleRetry}
            title="Retry Save"
            aria-label="Retry Save"
          >
            Retry Save
          </button>
        )}
      </div>

      {allNotes?.length > 0 && (
        <div className={styles.notes}>
          {allNotes?.map((note) => {
            const isOpen = openId === note.id;
            return (
              <div key={note.id} className={`${styles.note} ${isOpen ? styles.activeNote : ""
                }`}>
                <div className={styles.accordion}>
                  <div> {note.title} </div>
                  <button onClick={() => toggleItem(note.id)}>
                    {isOpen ? "-" : "+"}
                  </button>
                </div>
                {isOpen && (
                  < >
                    <div className={styles.noteContent}>{note.content} </div>

                    <div className={styles.actions}>
                      <button
                        className={styles.editButton}
                        aria-label="Edit note"
                        title="Edit note"
                        onClick={() => handleEditNote(note.id)}
                      >
                        <MdModeEditOutline />
                      </button>

                      <button
                        className={styles.deleteButton}
                        aria-label="Delete note"
                        title="Delete note"
                        onClick={() => handleDeleteNote(note.id)}
                      >
                        <MdDelete />
                      </button>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default NotesEditor;
