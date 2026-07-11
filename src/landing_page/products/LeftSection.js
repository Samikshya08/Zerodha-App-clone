import React from "react";
function LeftSection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  coin,
  googlePlay,
  appStore,
  
}) {
  return <div className="container mt-5">
    <div className="row p-5">
        <div className="col-6 p-5">
            <img src={imageURL} />
        </div>
        
        <div className="col-6 p-5 mt-5">
            <h3>{productName}</h3>
            <p>{productDescription}</p>

            <div>
                <a href={tryDemo}>Try Demo </a><i class="fa fa-long-arrow-right" aria-hidden="true" ></i>
                <a href={learnMore} style={{ marginLeft: '60px' }}>Learn More </a><i class="fa fa-long-arrow-right" aria-hidden="true" ></i>
                <a href={coin} style={{ marginLeft: '60px' }}>Coin </a><i class="fa fa-long-arrow-right" aria-hidden="true" ></i>
            </div>

            <div className="mt-4">
                <a href={googlePlay}>
                    <img src="media/googlePlayBadge.svg"/></a>
                <a href={appStore}>
                    <img src="media/appstoreBadge.svg" 
                    style={{ marginLeft: '50px' }}/></a>
            </div>
            
        </div>
    </div>
  </div>;
}

export default LeftSection;
