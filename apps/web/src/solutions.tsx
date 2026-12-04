import { mountPage } from './mount-page';
import { ProductPage, type ProductContent } from './product-page';
import source from './solution-content.json';
import { allSolutions } from './solution-routes';

const pages = source as Record<string, ProductContent>;
const page = pages[document.body.dataset.solutionRoute!];
const directory = allSolutions.map(entry => ({ ...entry, image: pages[entry.path].hero }));

mountPage(<ProductPage page={page} directory={directory} family="Solutions" />);
