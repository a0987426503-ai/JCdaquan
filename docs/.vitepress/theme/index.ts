import type { Theme } from 'vitepress';
import './styles/tokens.css';
import './styles/layout.css';
import Layout from './Layout.vue';
import HomeArchiveView from './components/HomeArchiveView.vue';
import BrandDirectoryTable from './components/BrandDirectoryTable.vue';
import PricingMatrixExplorer from './components/PricingMatrixExplorer.vue';
import BrandCompareWorkbench from './components/BrandCompareWorkbench.vue';
import CostEstimatorTool from './components/CostEstimatorTool.vue';
import SiteSearchTool from './components/SiteSearchTool.vue';
import NetworkTopologySvg from './components/NetworkTopologySvg.vue';
import SmartFold from './components/SmartFold.vue';
import CouponBadge from './components/CouponBadge.vue';
import BrandProfileView from './components/BrandProfileView.vue';

export default {
  Layout,
  enhanceApp({ app }) {
    app.component('HomeArchiveView', HomeArchiveView);
    app.component('BrandDirectoryTable', BrandDirectoryTable);
    app.component('PricingMatrixExplorer', PricingMatrixExplorer);
    app.component('BrandCompareWorkbench', BrandCompareWorkbench);
    app.component('CostEstimatorTool', CostEstimatorTool);
    app.component('SiteSearchTool', SiteSearchTool);
    app.component('NetworkTopologySvg', NetworkTopologySvg);
    app.component('SmartFold', SmartFold);
    app.component('CouponBadge', CouponBadge);
    app.component('BrandProfileView', BrandProfileView);
  },
} satisfies Theme;
