import { AffiliateProduct } from '../types';

export class AffiliateRegistryEngine {
  private products: AffiliateProduct[] = [
    {
      id: 'aff-grammarly-pro',
      title: 'Grammarly Student Premium',
      category: 'tool',
      description: 'Advanced AI grammar checking, plagiarism detection, and clarity suggestions tailored for college essays and research papers.',
      price: '$12/mo (Student 50% Off)',
      rating: 4.8,
      reviewsCount: 14200,
      badge: 'Student Favorite',
      imageUrl: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&auto=format&fit=crop&q=80',
      affiliateUrl: 'https://grammarly.com?ref=studenttoolkit',
      targetAudience: ['college', 'high-school', 'writing'],
      discountCode: 'STUDENT50',
      vendorName: 'Grammarly Inc.',
    },
    {
      id: 'aff-notion-plus',
      title: 'Notion Plus for Education',
      category: 'tool',
      description: 'Free upgrade for verified .edu emails. Organize notes, assignments, GPA goals, and semester research in one clean workspace.',
      price: 'FREE for .edu emails',
      rating: 4.9,
      reviewsCount: 28900,
      badge: 'Free with .edu',
      imageUrl: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=400&auto=format&fit=crop&q=80',
      affiliateUrl: 'https://notion.so/education?ref=studenttoolkit',
      targetAudience: ['college', 'high-school', 'planning'],
      vendorName: 'Notion Labs',
    },
    {
      id: 'aff-book-deep-work',
      title: 'Deep Work: Rules for Focused Success',
      category: 'book',
      description: 'By Cal Newport. Essential reading for mastering cognitive focus, eliminating distraction, and achieving peak study performance.',
      price: '$14.99',
      rating: 4.9,
      reviewsCount: 31500,
      badge: 'Bestseller',
      imageUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&auto=format&fit=crop&q=80',
      affiliateUrl: 'https://amazon.com/dp/1455586691?tag=studenttoolkit-20',
      targetAudience: ['all', 'study-habits'],
      vendorName: 'Grand Central Publishing',
    },
    {
      id: 'aff-book-atomic-habits',
      title: 'Atomic Habits by James Clear',
      category: 'book',
      description: 'Build sustainable study habits, break procrastination loops, and optimize daily study routines with tiny 1% daily gains.',
      price: '$16.20',
      rating: 4.9,
      reviewsCount: 112000,
      badge: '#1 Amazon Bestseller',
      imageUrl: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&auto=format&fit=crop&q=80',
      affiliateUrl: 'https://amazon.com/dp/0735211299?tag=studenttoolkit-20',
      targetAudience: ['all', 'productivity'],
      vendorName: 'Avery',
    },
    {
      id: 'aff-hw-ipad-air',
      title: 'Apple iPad Air (M2) Student Bundle',
      category: 'software',
      description: 'The ultimate digital note-taking tablet. Includes Apple Pencil support, GoodNotes compatibility, and education pricing discounts.',
      price: '$549 (Education Discount)',
      rating: 4.9,
      reviewsCount: 8400,
      badge: 'Apple Edu Savings',
      imageUrl: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&auto=format&fit=crop&q=80',
      affiliateUrl: 'https://apple.com/us-edu/shop?ref=studenttoolkit',
      targetAudience: ['stem', 'med-school', 'college'],
      discountCode: 'EDU-GIFT-CARD',
      vendorName: 'Apple Inc.',
    },
    {
      id: 'aff-course-python-data',
      title: 'Coursera: Python & Data Analysis for STEM',
      category: 'course',
      description: 'Master Python, Pandas, and data visualization for university lab reports, statistics research, and engineering homework.',
      price: '$39/mo Certificate Pass',
      rating: 4.8,
      reviewsCount: 9600,
      badge: 'University Accredited',
      imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&auto=format&fit=crop&q=80',
      affiliateUrl: 'https://coursera.org/specializations/python?ref=studenttoolkit',
      targetAudience: ['stem', 'coding', 'college'],
      vendorName: 'Coursera & University of Michigan',
    },
  ];

  public getAll(): AffiliateProduct[] {
    return this.products;
  }

  public getByCategory(cat: AffiliateProduct['category']): AffiliateProduct[] {
    return this.products.filter((p) => p.category === cat);
  }

  public getForAudience(audience: string): AffiliateProduct[] {
    return this.products.filter((p) =>
      p.targetAudience.includes('all') || p.targetAudience.includes(audience)
    );
  }

  public getRandomRecommendations(count: number = 3): AffiliateProduct[] {
    const shuffled = [...this.products].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  }
}

export const affiliateRegistry = new AffiliateRegistryEngine();
