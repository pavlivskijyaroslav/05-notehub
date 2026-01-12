import { useState } from 'react';
import { useDebounce } from 'use-debounce';
import ReactPaginate from 'react-paginate';
import css from './App.module.css';
import NoteList from '../NoteList/NoteList';
import Loader from '../Loader/Loader';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import SearchEmpty from '../SearchEmpty/SearchEmpty';
import SearchBox from '../SearchBox/SearchBox';
import { fetchNotes } from '../../services/noteService';
import type { NotesResponse } from '../../services/noteService';
import { useQuery, keepPreviousData } from '@tanstack/react-query';
import Modal from '../Modal/Modal';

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
          {isSuccess && data.totalPages > 1 && (
            <ReactPaginate
              pageCount={data.totalPages}
              pageRangeDisplayed={5}
              marginPagesDisplayed={1}
              onPageChange={({ selected }) => setPage(selected + 1)}
              forcePage={page - 1}
              containerClassName={css.pagination}
              activeClassName={css.active}
              nextLabel="→"
              previousLabel="←"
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
