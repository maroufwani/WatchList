import React from 'react';

const Typography = () => {
  return (
    <div className="container section">
      <div className="typography-docs">
        <h1 className="section-header">Typography & Design System</h1>
        
        <section className="doc-section">
            <h2>Font Stack</h2>
            <hr />
            <p>Primary Font: <code className="text-primary">"Cairo", sans-serif</code></p>
            <div className="grid-2">
                <div>
                   <span style={{fontSize: '3rem', fontWeight: 200, display: 'block'}}>Light 200</span>
                   <span style={{fontSize: '3rem', fontWeight: 300, display: 'block'}}>Light 300</span>
                   <span style={{fontSize: '3rem', fontWeight: 400, display: 'block'}}>Regular 400</span>
                </div>
                <div>
                   <span style={{fontSize: '3rem', fontWeight: 600, display: 'block'}}>SemiBold 600</span>
                   <span style={{fontSize: '3rem', fontWeight: 700, display: 'block'}}>Bold 700</span>
                   <span style={{fontSize: '3rem', fontWeight: 900, display: 'block'}}>Black 900</span>
                </div>
            </div>
        </section>

        <section className="doc-section">
          <h2>Headings</h2>
          <hr />
          <h1>Heading 1: The quick brown fox jumps over the lazy dog</h1>
          <h2>Heading 2: The quick brown fox jumps over the lazy dog</h2>
          <h3>Heading 3: The quick brown fox jumps over the lazy dog</h3>
          <h4>Heading 4: The quick brown fox jumps over the lazy dog</h4>
          <h5>Heading 5: The quick brown fox jumps over the lazy dog</h5>
          <h6>Heading 6: The quick brown fox jumps over the lazy dog</h6>
        </section>

        <section className="doc-section">
          <h2>Body Text</h2>
          <hr />
          <p>
            <strong>Paragraph:</strong> Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
            Vivamus lacinia odio vitae vestibulum vestibulum. Cras venenatis euismod malesuada. 
            Nulla facilisi. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
          <p className="lead">
            <strong>Lead Text:</strong> This is a lead paragraph. It stands out more than regular text.
          </p>
          <p className="text-small">
            <strong>Small Text:</strong> This is smaller text for captions or disclaimers.
          </p>
          <p className="text-muted">
             <strong>Muted Text:</strong> This text is muted used for secondary information.
          </p>
        </section>

        <section className="doc-section">
          <h2>Inline Elements</h2>
          <hr />
          <p>You can use the <mark>mark tag</mark> to highlight text.</p>
          <p><del>This line of text is meant to be treated as deleted text.</del></p>
          <p><s>This line of text is meant to be treated as no longer accurate.</s></p>
          <p><ins>This line of text is meant to be treated as an addition to the document.</ins></p>
          <p><u>This line of text will render as underlined.</u></p>
          <p><small>This line of text is meant to be treated as fine print.</small></p>
          <p><strong>This line rendered as bold text.</strong></p>
          <p><em>This line rendered as italicized text.</em></p>
          <p><a href="#">This is a text link</a></p>
        </section>

        <section className="doc-section">
            <h2>Blockquotes</h2>
            <hr />
            <blockquote className="blockquote">
                <p>A well-known quote, contained in a blockquote element.</p>
                <footer className="blockquote-footer">Someone famous in <cite title="Source Title">Source Title</cite></footer>
            </blockquote>
        </section>

        <section className="doc-section">
            <h2>Lists</h2>
            <hr />
            <div className="grid-2">
                <div>
                    <h3>Unordered List</h3>
                    <ul>
                        <li>Lorem ipsum dolor sit amet</li>
                        <li>Consectetur adipiscing elit</li>
                        <li>Integer molestie lorem at massa</li>
                        <li>Facilisis in pretium nisl aliquet</li>
                    </ul>
                </div>
                <div>
                    <h3>Ordered List</h3>
                    <ol>
                        <li>Lorem ipsum dolor sit amet</li>
                        <li>Consectetur adipiscing elit</li>
                        <li>Integer molestie lorem at massa</li>
                        <li>Facilisis in pretium nisl aliquet</li>
                    </ol>
                </div>
            </div>
        </section>

        <section className="doc-section">
            <h2>Buttons</h2>
            <hr />
            <div className="btn-group">
                <button className="btn">Primary Button</button>
                <button className="btn btn-outline">Outline Button</button>
                <button className="btn btn-small">Small Button</button>
                <button className="btn" disabled>Disabled</button>
            </div>
        </section>

        <section className="doc-section">
            <h2>Form Elements</h2>
            <hr />
            <form style={{maxWidth: '600px'}}>
                <div className="form-group">
                    <label>Text Input</label>
                    <input type="text" className="form-control" placeholder="Enter text here..." />
                </div>
                <div className="form-group">
                    <label>Password Input</label>
                    <input type="password" className="form-control" placeholder="Password" />
                </div>
                <div className="form-group">
                    <label>Select</label>
                    <select className="form-control">
                        <option>Option 1</option>
                        <option>Option 2</option>
                        <option>Option 3</option>
                    </select>
                </div>
                <div className="form-check">
                    <input type="checkbox" id="check1" />
                    <label htmlFor="check1">Checkbox input</label>
                </div>
                <div className="form-check">
                    <input type="radio" name="radio" id="radio1" />
                    <label htmlFor="radio1">Radio input</label>
                </div>
            </form>
        </section>

        <section className="doc-section">
            <h2>Reviews</h2>
            <hr />
            <div className="review-item">
                <div className="review-header">
                    <div className="review-avatar">JD</div>
                    <div className="review-info">
                        <div className="review-author">John Doe</div>
                        <div className="review-meta">
                            <span className="review-rating"><i className='bx bxs-star'></i> 8.5</span>
                            <span>Written on Dec 14, 2023</span>
                        </div>
                    </div>
                </div>
                <div className="review-content">
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                </div>
            </div>

            <div className="review-item">
                <div className="review-header">
                    <img src="https://i.pravatar.cc/150?img=5" alt="User" className="review-avatar" />
                    <div className="review-info">
                        <div className="review-author">Jane Smith</div>
                        <div className="review-meta">
                            <span className="review-rating"><i className='bx bxs-star'></i> 9.0</span>
                            <span>Written on Jan 05, 2024</span>
                        </div>
                    </div>
                </div>
                <div className="review-content">
                    <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.</p>
                </div>
            </div>
        </section>
      </div>
    </div>
  );
};

export default Typography;
