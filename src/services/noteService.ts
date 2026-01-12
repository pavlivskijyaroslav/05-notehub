import type { Note } from '../types/note';

import axios from 'axios';

const API_KEY = import.meta.env.VITE_API_KEY;
const BASE_URL = import.meta.env.VITE_API_URL;
const url = `${BASE_URL}notes`;

export interface FetchNotesParams {
  page: number;
  search?: string;
}

export interface NoteFormValues {
  title: string;
  content: string;
  tag: string;
}

export interface NotesResponse {
  notes: Note[];
  totalPages: number;
}

const fetchNotes = async ({
  page,
  search,
}: FetchNotesParams): Promise<NotesResponse> => {
  const { data } = await axios.get(url, {
    params: { page, search },
    headers: {
      Authorization: `Bearer ${API_KEY}`,
    },
  });

  return data;
};

const createNote = async (note: NoteFormValues) => {
  const { data } = await axios.post(
    url,
    {
      title: note.title,
      content: note.content,
      tag: note.tag,
    },
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${API_KEY}`,
      },
    }
  );
  console.log(data);
  return data;
};

const deleteNote = async (id: string) => {
  const { data } = await axios.delete(`${url}/${id}`, {
    headers: {
      Authorization: `Bearer ${API_KEY}`,
    },
  });
  return data;
};

export { fetchNotes, createNote, deleteNote };
