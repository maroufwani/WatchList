function ReviewCard({review}) {
    return (
        <div className="review-item">
            <div className="review-header">
                <div className="review-avatar"><img src={`https://ui-avatars.com/api/?name=${review.author}`} alt={review.author} /></div>
                <div className="review-info">
                    <div className="review-author">{review.author}</div>
                    <div className="review-meta">
                        <span className="review-rating"><i className='bx bxs-star'></i> {review.author_details.rating}</span>
                        <span>Written on {Date(review.created_at).toString()}</span>
                    </div>
                </div>
            </div>
            <div className="review-content">
                <p>{review.content}</p>
            </div>
        </div>
    )
}
export default ReviewCard;