import { mountPage } from './mount-page';
import { ProductPage, type ProductContent } from './product-page';
import source from './technology-content.json';
import { allTechnologies, technologyOverviewAlias } from './technology-routes';

const pages = source as Record<string, ProductContent>;
const route = document.body.dataset.technologyRoute!;
const page = pages[route === technologyOverviewAlias ? '/technologies' : route];

mountPage(<ProductPage page={page} directory={allTechnologies} family="Technologies" />);
