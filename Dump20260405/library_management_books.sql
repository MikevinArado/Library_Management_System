-- MySQL dump 10.13  Distrib 8.0.42, for Win64 (x86_64)
--
-- Host: localhost    Database: library_management
-- ------------------------------------------------------
-- Server version	8.0.42

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Dumping data for table `books`
--

LOCK TABLES `books` WRITE;
/*!40000 ALTER TABLE `books` DISABLE KEYS */;
INSERT INTO `books` VALUES (10,'Don Quixote',7,1606,1,0),(11,'Pride and Prejudice',8,1813,3,1),(12,'Jane Eyre',9,1847,3,1),(13,'Wuthering Heights',49,1847,2,0),(14,'The Picture of Dorian Gray',45,1890,2,0),(15,'Harry Potter and  the Philosopers stone',11,1997,1,0),(16,'The Hunger Games',12,2008,1,0),(17,'The Hobbit',47,1937,5,4),(18,'The Great Gatsby',13,1925,2,1),(19,'To Kill a Monkingbird',14,1960,1,0),(20,'1984',15,1949,3,2),(21,'Animal Farm',15,1945,1,0),(22,'Lord of the Flies',16,1954,1,0),(23,'The Count of Monte Cristo',17,1844,1,0),(24,'Madame Bovary',18,1856,1,0),(25,'War and Peace',19,1869,3,2),(26,'The Catcher in the Rye',20,1951,3,2),(27,'The Name of the Wind',21,2007,5,4),(28,'The Trial ',22,1925,3,2),(29,'The Stranger',23,1942,5,4),(30,'The book Theif',24,2005,1,1),(31,'Crime and Punishment',25,1866,1,1),(32,'And Then there were None',26,1939,1,1),(33,'East of Eden ',39,1952,2,2),(34,'Beloved ',28,1987,1,1),(35,'The Odyssey',28,1962,1,1),(36,'A Clockwork Karamazov',30,1880,1,1),(37,'The Brothers Karamazov',25,1880,2,2),(38,'Brave New World',32,1932,1,1),(39,'Invisible Man',33,1952,1,1),(41,'The Count of Monte Cristo',17,1844,1,1);
/*!40000 ALTER TABLE `books` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-04-05 12:38:52
