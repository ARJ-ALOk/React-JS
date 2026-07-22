Old way to write props and dynamic content
the problem is that we have to write same thing again and again so this is not good

import './App.css';

function App() {
return(
<div className='App'>
<h1>Product-showcase</h1>
<div className='Prduct-cart'>
<img src="/images/laptop.png" alt="gaming laptop"/>
<h3>Its a gaming laptop</h3>
<p>high-performance gaming laptop</p>
<span className='price'>$97359</span>
<button>Add to cart</button>
</div>

      <div className='Prduct-cart'>
        <img src="/images/phone.png" alt="smartphone"/>
        <h3>Its a gaming phone</h3>
        <p>high-performance gaming phone</p>
        <span className='price'>$57359</span>
        <button>Add to cart</button>
      </div>
    </div>

)
}

export default App;

Now we will use dynamic content to write our codes

import './App.css';
import './App.css';

function App(){
const productName = "gaming laptop pro";
const price = 12999;
const discription = "A high performence gaming laptop";
const onSale = true;

return (
<div className='App'>
<h1>Product Showcase</h1>

      <div className="product-card">
        <h3>{productName}
          {onSale && "On Sale"}
        </h3>
        <p>{discription}</p>
        <span className="price">${onSale ? price*0.8 : price}</span> --> this is the ternary function work as the if else statment
        {onSale}
      </div>
    </div>

)
}

export default App;

Now the problem is if we have to use more products then we have to copy paste them for each product , so here the props comes

Here we are showing props without destructuring
import './App.css';

function ProductCard(props){
return (
<div className='product-card'>
<img 
      src = {props.image}
      alt = {props.name}/>
<h3>{props.name}</h3>
<p>{props.discription}</p>
<span className='price'>{props.onSale ? props.price\*0.8 : props.price }</span>
<button onClick={()=>alert(`${props.name} added to cart`)}>
Add to cart</button>
</div>
)
}

function App(){
return (
<div className='App'>
<h1>Product Showcase</h1>
<ProductCard
        name = "gaming laptop pro"
        price = {97099}
        discription  = "A high performence gaming laptop"
         onSale = {true}
          image = './images/laptop.png'
          />

       <ProductCard
        name = "SmartPhone"
        price = {46099}
        discription  = "A high performence gaming phone"
         onSale = {false}
          image = './images/phone.png'
          />
        <ProductCard
        name = "headphones"
        price = {6099}
        discription  = "A high performence gaming headphone"
         onSale = {false}
          image = './images/headphone.png'
          />
    </div>

)
}

export default App;

This one with destructuring

import './App.css';

function ProductCard({name, image, discription, price, onSale=false, saleprice = price}){
return (
<div className='product-card'>
<img 
      src = {image}
      alt = {name}/>
<h3>{name}
{onSale && <span className='sale-badge'> SALE</span>}
</h3>
<p>{discription}</p>
<span className='price'>{
<!-- Here we use the tarnary function along with <> </> which is the react fragments helps us to return multiple elements without <div>-->
onSale ? (
<>
<span className='original-price'>${price}</span>
      <span className='sale-price'>${saleprice}</span>
</>
):(
`$${price}`
)

      }</span>
        <button onClick={()=>alert(`${name} added to cart`)}>
          Add to cart</button>

   </div>
  )
}

function App(){
return (
<div className='App'>
<h1>Product Showcase</h1>
<ProductCard
        name = "gaming laptop pro"
        price = {97099}
        discription  = "A high performence gaming laptop"
         onSale = {true}
          image = './images/laptop.png'
          />

       <ProductCard
        name = "SmartPhone"
        price = {46099}
        discription  = "A high performence gaming phone"
         onSale = {false}
          image = './images/phone.png'
          />
        <ProductCard
        name = "headphones"
        price = {6099}
        discription  = "A high performence gaming headphone"
         onSale = {false}
          image = './images/headphone.png'
          />
    </div>

)
}

export default App;

Now we will talk about children prop

import './App.css';

// BETTER EXAMPLE FOR CHILDREN PROP

function Section({ title, children }) { ==> here always remember in React any lowercase JSX tag like <section> is treated as a normal HTML element, not your custom component. So we have to start with uppercase in order to make a new component like functtion Section() function Card etc
return (
<div className="section">
<h2 className="section-title">{title}</h2>
<div className="section-content">
{children}
</div>
</div>
);
}

// a example of children prop
function Card({ children, className = "" }) {
return (
<div className={`Card ${className}`}>
{children}
</div>
);
}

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
<h3>
{name}
{onSale && <span className="sale-badge">SALE</span>}
</h3>
<p>{description}</p>
<span className="price">
{onSale ? (
<>
<span className="original-price">${price}</span>
            <span className="sale-price">${saleprice}</span>
</>
) : (
`$${price}`
)}
</span>
<button onClick={() => alert(`${name} added to cart`)}>
Add to cart
</button>
</Card>
);
}

function App() {
return (
<div className="App">
<h1>Product Showcase</h1>
<Section title="Sale Products">
<ProductCard
          name="Gaming Laptop Pro"
          price={97099}
          saleprice={77099}
          description="A high-performance gaming laptop"
          onSale={true}
          image="/images/laptop.png"
        />
</Section>
<Section title="Featured Products">
<ProductCard
          name="Smartphone"
          price={46099}
          description="A high-performance gaming phone"
          onSale={false}
          image="/images/phone.png"
        />
<ProductCard
          name="Headphones"
          price={6099}
          description="A high-performance gaming headphone"
          onSale={false}
          image="/images/headphone.png"
        />
</Section>
</div>
);
}

export default App;

now we are going to hande a array of products.
Which shows that how real applications get data from databases , apis and others.


import './App.css';

// BETTER EXAMPLE FOR CHILDREN PROP

function Section({ title, children }) {
  return (
    <div className="section">
      <h2 className="section-title">{title}</h2>
      <div className="section-content">
        {children}
      </div>
    </div>
  );
}

// a example of children prop
function Card({ children, className = "" }) {
  return (
    <div className={`Card ${className}`}>
      {children}
    </div>
  );
}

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
      <h3>
        {name}
        {onSale && <span className="sale-badge">SALE</span>}
      </h3>
      <p>{description}</p>
      <span className="price">
        {onSale ? (
          <>
            <span className="original-price">${price}</span>
            <span className="sale-price">${saleprice}</span>
          </>
        ) : (
          `${price}`
        )}
      </span>
      <button onClick={() => alert(`${name} added to cart`)}>
        Add to cart
      </button>
    </Card>
  );
}

function App() {

  const products = [
  {
    id:1,
    name:"Gaming laptop pro",
    description:"High performence laptop for gaming and performance",
    price : 12999,
    image : "/images/laptop.png",
    onSale : false
  },
  {
    id:2,
    name:"Gaming phone pro",
    description:"High performence phone for gaming and performance",
    price : 1499,
    image : "/images/;phone.png",
    onSale : true,
    saleprice : 1199
  },
  {
    id:3,
    name:"Gaming headphones pro",
    description:"High performence headphone for gaming and performance with a high res audio.",
    price : 1199,
    image : "/images/headphone.png",
    onSale : true,
    saleprice : 999
  }
  ]
  return (
    <div className="App">
      <h1>Product Showcase</h1>
    
      <Section title="Our Products">
        {products.map(product =>
          <ProductCard
          key={product.id}
          // {...product} --> this is the shortcut which covers all the props in once
          name={product.name}
          description={product.description}
          price={product.price}
          image={product.image}
          onSale={product.onSale}
          saleprice={product.saleprice}></ProductCard>
        )}
      </Section>
    </div>
  );
}

export default App;


Now we will create and organize the code as a professional.
-firstly we create a conponents folder in src where all the requuired folders and there files will be saved such as Card(Card.js, Card.css), ProductCard(.js, .css) , Section(.js, .css), data(products.js) and others which are required....
file structure should be  
      .
      .
      .
      src/
        components/
                  Card/
                      Card.js
                      Card.css
                  ProductCard/
                            ProductCard.js
                            ProductCard.css
                  .
                  .
                  .
      .
      .
      .
.
.
.

now the codes are written in there files and coresponding folders
such as function ProductCard will be in ProductCard.js and as,
when we structure different componets in diffent filew we need to export them using export defult <componentName>
and where we are gonna to use it there we have to import it using 
<import componentName from "path">
if the component is a const ... then component name should be written in {curlybraces}
example - <import {products} from ...>
and const items must be exported written as export const item name...