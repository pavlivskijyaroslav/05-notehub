import css from './App.module.css';

import { useState } from 'react';
import { useDebounce } from 'use-debounce';
import { fetchNotes } from '../../services/noteService';
import { useQuery, keepPreviousData } from '@tanstack/react-query';
import type { NotesResponse } from '../../services/noteService';

import NoteList from '../NoteList/NoteList';
import Modal from '../Modal/Modal';
import SearchBox from '../SearchBox/SearchBox';
import Loader from '../Loader/Loader';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import SearchEmpty from '../SearchEmpty/SearchEmpty';
import Pagination from '../Pagination/Pagination';

function App() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [debouncedSearch] = useDebounce(search, 300);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data, error, isSuccess, isLoading, isError } =
    useQuery<NotesResponse>({
      queryKey: ['notes', page, debouncedSearch],
      queryFn: () => fetchNotes({ page, search: debouncedSearch || undefined }),
      placeholderData: keepPreviousData,
    });
  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  return (
    <>
      <div className={css.app}>
        <header className={css.toolbar}>
          <SearchBox value={search} onChange={handleSearchChange} />
          {isSuccess && (
            <Pagination
              page={page}
              totalPages={data.totalPages}
              onPageChange={setPage}
            />
          )}
          <button className={css.button} onClick={() => setIsModalOpen(true)}>
            Create note +
          </button>
        </header>
        {isLoading ? <Loader /> : null}
        {isError ? <ErrorMessage message={error?.message} /> : null}

        {!isLoading && !isError && data && data.notes.length === 0 && (
          <SearchEmpty />
        )}
        {data && <NoteList notes={data.notes} />}
        {isModalOpen && <Modal onClose={() => setIsModalOpen(false)} />}
      </div>
    </>
  );
}

export default App;
