import './ProductCard.css'
import Card from '../Card/Card';

function ProductCard({
  name,
  image,
  description,
  price,
  onSale = false,
  saleprice = price,
}) {
  return (
    <Card className="product-card">
      <img src={image} alt={name} />
      <div className='product-info'>
      <h3>
        {name}
        {onSale && <span className="sale-badge">SALE</span>}
      </h3>
      <p>{description}</p>
      <span className="price-section">
        {onSale ? (
          <>
            <span className="original-price">${price}</span>
            <span className="sale-price">${saleprice}</span>
          </>
        ) : (
          <span className='price'>${price}</span>
        )}
      </span>
      <button className='add-to-cart-button' onClick={() => alert(`${name} added to cart`)}>
        Add to cart
      </button>
      </div>
    </Card>
  );

}

export default ProductCard;
