import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import { CategoryStrip } from './components/CategoryStrip';
import { type ActivePage, Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MaduraiShowroomSection } from './components/MaduraiShowroomSection';
import { PageLoader, WOODRA_LOADING_LOGO } from './components/PageLoader';
import { ProductCatalog, type SortOption } from './components/ProductCatalog';

const AboutUsPage = lazy(() =>
  import('./components/AboutContactPages').then((m) => ({ default: m.AboutUsPage })),
);
const ContactUsPage = lazy(() =>
  import('./components/AboutContactPages').then((m) => ({ default: m.ContactUsPage })),
);
const CartDrawer = lazy(() =>
  import('./components/CartDrawer').then((m) => ({ default: m.CartDrawer })),
);
const CustomStudioModal = lazy(() =>
  import('./components/CustomStudio').then((m) => ({ default: m.CustomStudioModal })),
);
const ProductPreviewModal = lazy(() =>
  import('./components/ProductPreviewModal').then((m) => ({ default: m.ProductPreviewModal })),
);
const WoodraBot = lazy(() =>
  import('./components/WoodraBot').then((m) => ({ default: m.WoodraBot })),
);
import {
  PRODUCTS,
  calculateCustomPrice,
  createDefaultCustomization,
} from './data/catalog';
import {
  CartItem,
  CategoryKey,
  CustomizationConfig,
  MaterialType,
  Product,
} from './types/furniture';

const CART_STORAGE_KEY = 'woodra_madurai_cart_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('All');
  const [activeStripKey, setActiveStripKey] = useState<string>('all');
  const [activeMaterial, setActiveMaterial] = useState<MaterialType | 'All'>('All');
  const [sortBy, setSortBy] = useState<SortOption>('popularity');

  const [cartItems, setCartItems] = useState<CartItem[]>(loadInitialCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartMounted, setCartMounted] = useState(false);
  const [cartInitialStep, setCartInitialStep] = useState<'cart' | 'checkout'>('cart');

  const [previewProduct, setPreviewProduct] = useState<Product | null>(null);
  const [studioConfig, setStudioConfig] = useState<CustomizationConfig>(() =>
    createDefaultCustomization('vaigai-sofa'),
  );
  const [customModalOpen, setCustomModalOpen] = useState(false);
  const [woodraBotOpen, setWoodraBotOpen] = useState(false);
  const [woodraBotMounted, setWoodraBotMounted] = useState(false);
  const [loaderVisible, setLoaderVisible] = useState(true);
  const [loaderFading, setLoaderFading] = useState(false);

  useEffect(() => {
    if (cartOpen) setCartMounted(true);
  }, [cartOpen]);

  useEffect(() => {
    if (woodraBotOpen) setWoodraBotMounted(true);
  }, [woodraBotOpen]);

  useEffect(() => {
    let minDelayDone = false;
    let domReady = document.readyState !== 'loading';
    let hideTimer: number | undefined;
    let finished = false;

    const finishLoading = () => {
      if (finished || !minDelayDone || !domReady) return;
      finished = true;
      setLoaderFading(true);
      hideTimer = window.setTimeout(() => {
        setLoaderVisible(false);
      }, 250);
    };

    const minTimer = window.setTimeout(() => {
      minDelayDone = true;
      finishLoading();
    }, 450);

    const maxTimer = window.setTimeout(() => {
      minDelayDone = true;
      domReady = true;
      finishLoading();
    }, 950);

    const onReady = () => {
      domReady = true;
      finishLoading();
    };

    if (!domReady) {
      document.addEventListener('DOMContentLoaded', onReady, { once: true });
      window.addEventListener('load', onReady, { once: true });
    }

    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
      if (hideTimer) window.clearTimeout(hideTimer);
      document.removeEventListener('DOMContentLoaded', onReady);
      window.removeEventListener('load', onReady);
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems],
  );

  const scrollToSection = useCallback((sectionId: string) => {
    if (sectionId === 'custom-studio') {
      setCustomModalOpen(true);
      return;
    }
    setActivePage('home');
    window.setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  }, []);

  const handleSelectCategory = useCallback((cat: CategoryKey) => {
    setActiveCategory(cat);
    const matchingStrip =
      cat === 'All'
        ? 'all'
        : cat === 'Living Room Furniture'
          ? 'living-room'
          : cat === 'Bed Room Furniture'
            ? 'bedroom'
            : cat === 'Office Room Furniture'
              ? 'office'
              : cat === 'Study Room Furniture'
                ? 'study'
                : cat === 'Mattress & Bedding'
                  ? 'mattress'
                  : cat === 'Kitchen & Dining Room'
                    ? 'dining'
                    : 'utilities';
    setActiveStripKey(matchingStrip);
  }, []);

  const handleSelectStripItem = useCallback(
    (key: string, category: CategoryKey) => {
      setActiveStripKey(key);
      setActiveCategory(category);
      scrollToSection('catalog');
    },
    [scrollToSection],
  );

  const handleResetFilters = useCallback(() => {
    setSearchQuery('');
    setActiveCategory('All');
    setActiveStripKey('all');
    setActiveMaterial('All');
    setSortBy('popularity');
  }, []);

  const addStandardProductToCart = useCallback((product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find(
        (item) => !item.isCustomized && item.productId === product.id,
      );
      if (existing) {
        return prev.map((item) =>
          item.cartItemId === existing.cartItemId
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      const nextItem: CartItem = {
        cartItemId: `std-${product.id}`,
        productId: product.id,
        name: product.name,
        category: product.category,
        material: product.material,
        unitPrice: product.price,
        mrp: product.mrp,
        quantity: 1,
        imageUrl: product.imageUrl,
        illustration: product.illustration,
        isCustomized: false,
      };
      return [...prev, nextItem];
    });
  }, []);

  const buildCustomCartItem = useCallback((config: CustomizationConfig): CartItem => {
    const calc = calculateCustomPrice(config);
    const baseName = calc.product
      ? calc.product.name
      : 'Bespoke Custom Furniture Order';
    return {
      cartItemId: `custom-${config.baseProductId}-${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 6)}`,
      productId: config.baseProductId,
      name: `${baseName} (Custom)`,
      category: calc.product ? calc.product.category : 'Custom Studio Build',
      material: calc.product ? calc.product.material : 'Solid Teak Timber',
      unitPrice: calc.finalPrice,
      mrp: calc.finalMrp,
      quantity: 1,
      imageUrl: calc.product?.imageUrl,
      illustration: calc.product ? calc.product.illustration : 'bespoke-custom',
      isCustomized: true,
      customizationSummary: {
        designStyle: calc.designStyle.label,
        woodFinish: calc.woodFinish.name,
        woodHex: calc.woodFinish.hex,
        upholstery: calc.hasUpholstery ? calc.upholstery.name : undefined,
        upholsteryHex: calc.hasUpholstery ? calc.upholstery.hex : undefined,
        dimensions: calc.dimensionLabel,
        addOns: calc.selectedAddOns.map((a) => a.label),
        styleNotes: config.styleNotes.trim() || undefined,
      },
    };
  }, []);

  const handleAddCustomToCart = useCallback(
    (config: CustomizationConfig) => {
      const item = buildCustomCartItem(config);
      setCartItems((prev) => [...prev, item]);
      setCartInitialStep('cart');
      setCartOpen(true);
    },
    [buildCustomCartItem],
  );

  const handleBuyCustomNow = useCallback(
    (config: CustomizationConfig) => {
      const item = buildCustomCartItem(config);
      setCartItems((prev) => [...prev, item]);
      setCartInitialStep('checkout');
      setCartOpen(true);
    },
    [buildCustomCartItem],
  );

  const handleBuyStandardNow = useCallback(
    (product: Product) => {
      addStandardProductToCart(product);
      setPreviewProduct(null);
      setCartInitialStep('checkout');
      setCartOpen(true);
    },
    [addStandardProductToCart],
  );

  const handleCustomizeProduct = useCallback((product: Product) => {
    setStudioConfig(createDefaultCustomization(product.id));
    setCustomModalOpen(true);
  }, []);

  const handleCustomizeFromBot = useCallback(
    (product: Product, woodFinishId?: string, upholsteryId?: string) => {
      const base = createDefaultCustomization(product.id);
      setStudioConfig({
        ...base,
        woodFinishId: woodFinishId || base.woodFinishId,
        upholsteryId: upholsteryId || base.upholsteryId,
      });
      setWoodraBotOpen(false);
      setCustomModalOpen(true);
    },
    [],
  );

  const handleViewProductFromBot = useCallback((product: Product) => {
    setWoodraBotOpen(false);
    setActivePage('home');
    setPreviewProduct(product);
  }, []);

  const handleUpdateQty = useCallback((cartItemId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const handleRemoveCartItem = useCallback((cartItemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const handleNavigatePage = useCallback((page: ActivePage) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const featuredSofa = useMemo(
    () => PRODUCTS.find((p) => p.id === 'vaigai-sofa') ?? PRODUCTS[0],
    [],
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#E7E8D1] text-[#262422]">
      <PageLoader visible={loaderVisible} fadingOut={loaderFading} />
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
        onScrollToSection={scrollToSection}
        cartCount={cartCount}
        onOpenCart={() => {
          setCartInitialStep('cart');
          setCartOpen(true);
        }}
        activePage={activePage}
        onNavigatePage={handleNavigatePage}
      />

      <main className="flex-1">
        {activePage === 'about' ? (
          <Suspense
            fallback={
              <div className="py-24 text-center text-sm text-[#262422]/70">
                Loading About Woodra...
              </div>
            }
          >
            <AboutUsPage
              onBackHome={() => handleNavigatePage('home')}
              onExploreCatalog={() => scrollToSection('catalog')}
              onGoToContact={() => handleNavigatePage('contact')}
            />
          </Suspense>
        ) : activePage === 'contact' ? (
          <Suspense
            fallback={
              <div className="py-24 text-center text-sm text-[#262422]/70">
                Loading Contact Madurai Showroom...
              </div>
            }
          >
            <ContactUsPage
              onBackHome={() => handleNavigatePage('home')}
              onGoToAbout={() => handleNavigatePage('about')}
            />
          </Suspense>
        ) : (
          <>
            <HeroSection
              onExploreCollection={() => scrollToSection('catalog')}
              onOpenCustomStudio={() => scrollToSection('custom-studio')}
              onCustomizeFeatured={() => handleCustomizeProduct(featuredSofa)}
            />

            <CategoryStrip
              activeStripKey={activeStripKey}
              onSelectStripItem={handleSelectStripItem}
            />

            <ProductCatalog
              products={PRODUCTS}
              activeCategory={activeCategory}
              onCategoryChange={handleSelectCategory}
              activeMaterial={activeMaterial}
              onMaterialChange={setActiveMaterial}
              searchQuery={searchQuery}
              onClearSearch={() => setSearchQuery('')}
              sortBy={sortBy}
              onSortChange={setSortBy}
              onResetFilters={handleResetFilters}
              onAddToCart={addStandardProductToCart}
              onCustomizeProduct={handleCustomizeProduct}
              onPreviewProduct={setPreviewProduct}
              onOpenWoodraBot={() => setWoodraBotOpen(true)}
            />

            <MaduraiShowroomSection />
          </>
        )}
      </main>

      <Footer
        onSelectCategory={handleSelectCategory}
        onScrollToSection={scrollToSection}
        onNavigatePage={handleNavigatePage}
      />

      {!woodraBotMounted && !woodraBotOpen && (
        <button
          type="button"
          onClick={() => setWoodraBotOpen(true)}
          aria-label="Open Woodra room and color furniture advisor"
          title="Woodra"
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 h-14 w-14 rounded-full bg-[#F7F7F0] hover:scale-105 border-2 border-[#3B6E6C] shadow-xl flex items-center justify-center p-1.5 overflow-hidden transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B85042]"
        >
          <img
            src={WOODRA_LOADING_LOGO}
            alt="Woodra Logo"
            referrerPolicy="no-referrer"
            className="h-full w-full rounded-full object-contain"
          />
        </button>
      )}

      <Suspense fallback={null}>
        {previewProduct && (
          <ProductPreviewModal
            product={previewProduct}
            onClose={() => setPreviewProduct(null)}
            onAddToCart={addStandardProductToCart}
            onBuyNow={handleBuyStandardNow}
            onCustomize={handleCustomizeProduct}
          />
        )}

        {customModalOpen && (
          <CustomStudioModal
            open={customModalOpen}
            config={studioConfig}
            onChange={setStudioConfig}
            onClose={() => setCustomModalOpen(false)}
            onAddCustomToCart={handleAddCustomToCart}
            onBuyCustomNow={handleBuyCustomNow}
          />
        )}

        {(cartMounted || cartOpen) && (
          <CartDrawer
            open={cartOpen}
            initialStep={cartInitialStep}
            items={cartItems}
            onClose={() => setCartOpen(false)}
            onUpdateQty={handleUpdateQty}
            onRemoveItem={handleRemoveCartItem}
            onClearCart={handleClearCart}
          />
        )}

        {(woodraBotMounted || woodraBotOpen) && (
          <WoodraBot
            open={woodraBotOpen}
            onOpenChange={setWoodraBotOpen}
            onAddToCart={addStandardProductToCart}
            onCustomizeWithColors={handleCustomizeFromBot}
            onViewProductInCatalog={handleViewProductFromBot}
          />
        )}
      </Suspense>
    </div>
  );
}
