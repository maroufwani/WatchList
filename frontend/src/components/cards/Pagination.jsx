import { Link } from "react-router-dom";
function Pagination (props) {

    let start = Math.max(1, props.page - 2);
    let end = Math.min(props.pages, props.page + 2);
    if (props.page <= 2) {
        start = 1;
        end = Math.min(props.pages, 5);
    }
    if (props.page >= props.pages - 1) {
        end = props.pages;
        start = Math.max(1, props.pages - 4);
    }
    const len = end-start+1;
    return(
                    <div className="pagination">
                {(props.page && props.page > 3) ? (<><Link to={`/search?${props.query?(`query=${props.query}&`):null}page=${1}`} className="pagination-item">1</Link></>) : null}
                {(props.page && props.page>4)? (<span className="pagination-item">...</span>):null}
                {Array.from({ length: len }).map((n, i) => {
                    const pag = start + i
                        return (<Link key={i} to={`/search?query=${props.query}&page=${pag}`} className={`pagination-item ${(props.curPage == pag) && (`active`)}`}>{pag}</Link>
                        )
                })}
                {(props.page && props.page<props.pages-3)? (<span className="pagination-item">...</span>):null}
                {(props.page && props.page < props.pages-2 ) ? (<Link to={`/search?query=${props.query}&page=${props.pages}`} className="pagination-item">{props.pages}</Link>):null}
            </div>
    )
}
export default Pagination;