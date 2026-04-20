package com.publication.app.controller;

import com.publication.app.entity.Book;
import com.publication.app.service.BookService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/books")
public class BookController {

    private final BookService bookService;

    public BookController(BookService bookService) {
        this.bookService = bookService;
    }

    @GetMapping
    public List<Book> getAllBooks() {
        return bookService.getAllBooks();
    }

    @PostMapping
    public Book addBook(@RequestBody Book book) {
        return bookService.addBook(book);
    }

    @GetMapping("/{id}")
    public Book getBookById(@PathVariable Integer id) {
        return bookService.getBookById(id)
                .orElseThrow(() -> new RuntimeException("Book not found"));
    }

    @PutMapping("/{id}")
    public Book updateBook(@PathVariable Integer id, @RequestBody Book book) {
        return bookService.updateBook(id, book);
    }

    @DeleteMapping("/{id}")
    public String deleteBook(@PathVariable Integer id) {
        bookService.deleteBook(id);
        return "Book deleted successfully";
    }

    @GetMapping("/search/name/{name}")
    public List<Book> searchByName(@PathVariable String name) {
        return bookService.searchByBookName(name);
    }

    @GetMapping("/search/class/{className}")
    public List<Book> searchByClass(@PathVariable String className) {
        return bookService.searchByClassName(className);
    }

    @GetMapping("/search/subject/{subjectName}")
    public List<Book> searchBySubject(@PathVariable String subjectName) {
        return bookService.searchBySubjectName(subjectName);
    }
}