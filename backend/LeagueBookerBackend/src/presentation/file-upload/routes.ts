import { Router } from 'express';
import { FileUploadController } from './controller';
import { FileUploadService } from '../services/file-upload.service';
import { FileUploadMiddleware } from '../middlewares/file-upload.middleware';
import { TypeMiddleware } from '../middlewares/type.middleware';


export class FileUploadRoutes {


  static get routes(): Router {

    const router = Router();
    const controller = new FileUploadController(
      new FileUploadService()
    );


    router.use( FileUploadMiddleware.containFiles );
    router.use( TypeMiddleware.validTypes(['perfil','tournament','team','news']) );

    
    // Definir las rutas
    // api/upload/single/<user|category|product>/
    // api/upload/multiple/<perfil|>/
    router.post('/single/:type', controller.uploadFile );





    return router;
  }


}