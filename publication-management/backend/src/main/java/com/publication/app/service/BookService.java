package com.publication.app.service;

import com.publication.app.entity.Book;
import com.publication.app.repository.BookRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class BookService {

    private final BookRepository bookRepository;

    public BookService(BookRepository bookRepository) {
        this.bookRepository = bookRepository;
    }

    public List<Book> getAllBooks() {
        return bookRepository.findAll();
    }

    public Book addBook(Book book) {
        return bookRepository.save(book);
    }

    public Optional<Book> getBookById(Integer id) {
        return bookRepository.findById(id);
    }

    public Book updateBook(Integer id, Book updatedBook) {
        return bookRepository.findById(id).map(book -> {
            book.setBookName(updatedBook.getBookName());
            book.setClassName(updatedBook.getClassName());
            book.setSubjectName(updatedBook.getSubjectName());
            book.setAuthorName(updatedBook.getAuthorName());
            book.setPublicationName(updatedBook.getPublicationName());
            book.setPrice(updatedBook.getPrice());
            book.setEdition(updatedBook.getEdition());
            book.setLanguage(updatedBook.getLanguage());
            book.setIsbnCode(updatedBook.getIsbnCode());
            book.setStock(updatedBook.getStock());
            book.setDescription(updatedBook.getDescription());
            return bookRepository.save(book);
        }).orElseThrow(() -> new RuntimeException("Book not found with id " + id));
    }

    public void deleteBook(Integer id) {
        bookRepository.deleteById(id);
    }

    public List<Book> searchByBookName(String name) {
        return bookRepository.findByBookNameContainingIgnoreCase(name);
    }

    public List<Book> searchByClassName(String className) {
        return bookRepository.findByClassNameContainingIgnoreCase(className);
    }

    public List<Book> searchBySubjectName(String subjectName) {
        return bookRepository.findBySubjectNameContainingIgnoreCase(subjectName);
    }
}