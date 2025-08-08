// Write your code here
import {Component} from 'react'
import {BsPlusSquare, BsDashSquare} from 'react-icons/bs'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import Header from '../Header'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class ProductItemDetails extends Component {
  state = {
    productData: {},
    proNumber: 1,
    similarProductsData: [],
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getProductItem()
  }

  getProductItem = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const {match} = this.props
    const {params} = match
    const {id} = params

    const jwtToken = Cookies.get('jwt_token')

    const url = `https://apis.ccbp.in/products/${id}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      const updatedData = {
        id: data.id,
        imageUrl: data.image_url,
        availability: data.availability,
        brand: data.brand,
        description: data.description,
        price: data.price,
        rating: data.rating,
        similarProducts: data.similar_products,
        style: data.style,
        title: data.title,
        totalReviews: data.total_reviews,
      }
      const similarPro = data.similar_products.map(each => ({
        id: each.id,
        imageUrl: each.image_url,
        availability: each.availability,
        brand: each.brand,
        description: each.description,
        price: each.price,
        rating: each.rating,
        style: each.style,
        title: each.title,
        totalReviews: each.total_reviews,
      }))
      this.setState({
        productData: updatedData,
        similarProductsData: similarPro,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
      this.failureView()
    }
  }

  onClickContinueShopping = () => {
    const {history} = this.props
    history.replace('/products')
  }

  failureView = () => (
    <div className="products-error-view-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-error-view-img.png"
        alt="failure view"
        className="products-failure-img"
      />
      <h1>Product Not Found</h1>
      <button type="button" onClick={this.onClickContinueShopping}>
        Continue Shopping
      </button>
    </div>
  )

  renderLoader = () => (
    <div className="products-loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#0b69ff" height="50" width="50" />
    </div>
  )

  increaseNumber = () => {
    this.setState(prevState => ({proNumber: prevState.proNumber + 1}))
  }

  decreaseNumber = () => {
    const {proNumber} = this.state
    if (proNumber > 1) {
      this.setState(prevState => ({proNumber: prevState.proNumber - 1}))
    }
  }

  renderCode = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderProItemDetails()
      case apiStatusConstants.failure:
        return this.failureView()
      case apiStatusConstants.inProgress:
        return this.renderLoader()
      default:
        return null
    }
  }

  renderProItemDetails = () => {
    const {productData, proNumber, similarProductsData} = this.state
    const {
      id,
      imageUrl,
      availability,
      brand,
      description,
      price,
      rating,
      title,
      totalReviews,
    } = productData

    return (
      <div>
        <Header />
        <div className="bg-pro" key={id}>
          <img src={imageUrl} alt="product" className="pro-image" />
          <div className="bg-pro-title">
            <h1>{title}</h1>
            <p className="price">Rs {price}/-</p>
            <div className="rating-row">
              <div className="rating-container">
                <p className="rating">{rating}</p>
                <img
                  src="https://assets.ccbp.in/frontend/react-js/star-img.png"
                  alt="star"
                  className="star"
                />
              </div>
              <p>{totalReviews} Reviews</p>
            </div>
            <p>{description}</p>
            <p>Available : {availability}</p>
            <p>Brand : {brand}</p>
            <div className="pro-button-container">
              <button
                type="button"
                onClick={this.decreaseNumber}
                data-testid="minus"
                className="button-dnp"
              >
                <BsDashSquare />
              </button>
              <p className="add-items">{proNumber}</p>
              <button
                type="button"
                onClick={this.increaseNumber}
                data-testid="plus"
                className="button-dnp"
              >
                <BsPlusSquare />
              </button>
            </div>
            <button type="button" className="btn-add2cart">
              ADD TO CART
            </button>
          </div>
        </div>

        <h1 className="similar-heading">Similar Products</h1>
        <div className="bg-similar-pro">
          <ul className="products-list">
            {similarProductsData.map(each => (
              <li className="product-item" key={each.id}>
                <img
                  src={each.imageUrl}
                  alt="similar product"
                  className="thumbnail"
                />
                <h1 className="title">{each.title}</h1>
                <p className="brand">by {each.brand}</p>
                <div className="product-details">
                  <p className="price">Rs {each.price}/-</p>
                  <div className="rating-container">
                    <p className="rating">{each.rating}</p>
                    <img
                      src="https://assets.ccbp.in/frontend/react-js/star-img.png"
                      alt="star"
                      className="star"
                    />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    )
  }

  render() {
    return this.renderCode()
  }
}

export default ProductItemDetails
