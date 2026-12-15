import { getAllCategories } from '@/lib/actions/product.actions';
import AdvertiserBanner from '@/components/advertiser-banner';
import SearchPanel from './search-panel';
import { loadResults } from './results';

// Some supplier categories use generic names for watch and jewelry accessories.
const departments = [
    {
        name: 'Watches',
        matches: /watch|wearable|smart wristband|^Diamond Marketplace$|^Interior Parts$/i,
    },
    {
        name: 'Jewelry',
        matches: /jewel|bracelet|bangle|brooch|charm|earring|\brings?\b|necklace|pendant|gemstone|k-gold|^Home Office Storage$|^Tools Storage$|^Sports Accessories$|^Storage Bags & Cases & Boxes$/i,
    },
];

export async function generateMetadata(props:{
    searchParams: Promise<{
        q:string;
        category:string;
        price:string;
        rating:string;
    }>
}) {
    const {
        q='all',
        category='all',
        price='all',
        rating='all'
    } = await props.searchParams;
    const isQuerySet = q && q !== 'all' && q.trim() !== '';
    const isCategorySet = category && category !== 'all' && category.trim() !== '';
    const isPriceSet = price && price !== 'all' && price.trim() !== '';
    const isRatingSet = rating && rating !== 'all' && rating.trim() !== '';
    if(isQuerySet || isCategorySet || isPriceSet || isRatingSet){
        return {
            title: `Search ${isQuerySet ? q : ''}
            ${isCategorySet ? ': Category  ' + category : ''}
            ${isPriceSet ? ' priced ' + price : ''}
            ${isRatingSet ? ' with rating ' + rating : ''}`
        }
    }else{

    }return {
        title: "Search Products"
    }
    
}

const SearchPage = async (props:{
    searchParams: Promise<{
        q?: string;
        category?: string;
        price?: string;
        rating?: string;
        sort?: string;
        mix?: string;
        color?: string;
        style?: string;
        gender?: string;
        page?: string;
    }>
}) => {
    const {
        q = 'all',
        category = 'all',
        price = 'all',
        rating = 'all',
        sort = 'mixed',
        mix,
        color = 'all',
        style = 'all',
        gender = 'all',
        page = '1'
    } = await props.searchParams;

    const initial = {
        query: q, category, color, style, gender, sort,
        price: /^\d+-\d+$/.test(price) ? price : 'all',
        rating: /^[1-5]$/.test(rating) ? rating : 'all',
        page: Math.max(1, Math.floor(Number(page)) || 1),
        mixSeed: typeof mix === 'string' && mix.length <= 64 && mix || crypto.randomUUID(),
    };
    const [results, catalog] = await Promise.all([loadResults(initial), getAllCategories()]);
    const categories = catalog
        .map(item => item.category)
        .sort((a, b) => a.localeCompare(b));
    const groups = departments.map(({ name }) => ({
        name,
        labels: categories.filter(label => departments.find(group => group.matches.test(label))?.name === name),
    }));

    return (
        
    <div>
      <AdvertiserBanner tier="Diamond" placement="search-top" className="mb-8" />
      <AdvertiserBanner tier="Platinum" placement="search-top" className="mb-8" />
      <AdvertiserBanner tier="Silver" className="mb-8" />
      <SearchPanel key={JSON.stringify(initial)} initial={initial} results={results} groups={groups}>
        <AdvertiserBanner tier="Gold" placement="search-sidebar" className="mt-8 w-full md:sticky md:top-4" />
      </SearchPanel>
    </div>)
}

export default SearchPage;
