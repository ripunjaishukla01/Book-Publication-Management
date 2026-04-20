
package com.publication.app.repository;

import com.publication.app.entity.Book;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BookRepository extends JpaRepository<Book, Integer> {
    List<Book> findByBookNameContainingIgnoreCase(String bookName);
    List<Book> findByClassNameContainingIgnoreCase(String className);
    List<Book> findBySubjectNameContainingIgnoreCase(String subjectName);
}