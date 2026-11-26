import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { fetchPublicPackages } from '../services/pricingService';
import { WEB_PACKAGES } from '../constants/webPackages';
import { APP_PACKAGES, BASE_APP_PRICE, COUPON_CODE, COUPON_DISCOUNT } from '../constants/appPackages';

const PricingContext = createContext();

export function PricingProvider({ children }) {
  // استخدام الثوابت كقيمة ابتدائية مضمونة وسريعة
  const [webPackages, setWebPackages] = useState(WEB_PACKAGES);
  const [appPackages, setAppPackages] = useState(APP_PACKAGES);
  const [coupon, setCoupon] = useState({
    code: COUPON_CODE,
    discountPercent: COUPON_DISCOUNT * 100,
    isActive: true,
  });
  const [loading, setLoading] = useState(true);

  const loadPricing = useCallback(async () => {
    try {
      const res = await fetchPublicPackages();
      if (res && res.success) {
        if (Array.isArray(res.websites) && res.websites.length > 0) {
          setWebPackages(res.websites);
        }
        if (Array.isArray(res.applications) && res.applications.length > 0) {
          setAppPackages(res.applications);
        }
        if (res.coupon) {
          setCoupon(res.coupon);
        }
      }
    } catch (err) {
      console.warn('استخدام الباقات الافتراضية محلياً (الخادم لم يستجب بعد)');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPricing();
  }, [loadPricing]);

  // دالة مساعدة للحصول على باقة محددة بالاسم أو الـ ID
  const getWebPackageByName = (name) => {
    return webPackages.find((p) => p.name === name || p.id === name) || webPackages[0];
  };

  const getAppPackageByName = (name) => {
    return appPackages.find((p) => p.name === name || p.id === name) || appPackages[0];
  };

  return (
    <PricingContext.Provider
      value={{
        webPackages,
        appPackages,
        coupon,
        loading,
        refreshPricing: loadPricing,
        getWebPackageByName,
        getAppPackageByName,
      }}
    >
      {children}
    </PricingContext.Provider>
  );
}

export function usePricing() {
  const context = useContext(PricingContext);
  if (!context) {
    throw new Error('usePricing must be used within a PricingProvider');
  }
  return context;
}
