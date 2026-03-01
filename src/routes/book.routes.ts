import express from "express";
import { Request, Response, NextFunction } from 'express';
 
import prisma from "../db";
 
const router = express.Router();
 
 
router.get("/books", (req: Request, res: Response, next: NextFunction) => {
  prisma.book
    .findMany({include: { author: true}})
    .then(books => {
      books.forEach( book => {
        console.log(book.title);
        console.log(book.year);
      });
    })
    .catch(err => {
      console.log('Error getting books from DB', err);
      res.status(500).json({ message: 'Error getting books from DB' });
    });
});
 
 
export default router;