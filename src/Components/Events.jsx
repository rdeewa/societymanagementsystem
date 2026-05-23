import React, { useEffect, useState } from "react";
import { BaseUrl, ImgUrl } from "../BaseURL";
import { FaCalendarAlt, FaClock } from "react-icons/fa";

import "bootstrap/dist/js/bootstrap.bundle.min";

const Events = ({ limit }) => {
  const owner = JSON.parse(localStorage.getItem("owner"));

  const societyId = owner?.society_id;

  const [events, setEvents] = useState([]);

  const [loading, setLoading] = useState(true);

  const displayedEvents = limit ? events.slice(0, limit) : events;

  const fetchEvents = async () => {
    try {
      const res = await fetch(
        `${BaseUrl}/get_events.php?society_id=${societyId}`,
      );

      const data = await res.json();

      if (data.status === "success") {
        setEvents(data.events || []);
      }
    } catch (error) {
      console.log("Event Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary"></div>
      </div>
    );
  }

  return (
    <div
      className="container py-4"
      style={{
        paddingBottom: "90px",
      }}
    >
      {/* HEADER */}

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold mb-1">Festival Events</h3>

          <div className="text-muted small">Society Events & Celebrations</div>
        </div>

        <div
          className="bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center shadow-sm"
          style={{
            width: "60px",
            height: "60px",
          }}
        >
          <i className="bi bi-calendar-event-fill text-primary fs-3"></i>
        </div>
      </div>

      {/* EMPTY */}

      {events.length === 0 ? (
        <div className="text-center mt-5">
          <img
            src="https://cdn-icons-png.flaticon.com/512/4076/4076478.png"
            alt=""
            style={{
              width: "130px",
              opacity: 0.7,
            }}
          />

          <h5 className="mt-3 fw-bold">No Events Found</h5>

          <p className="text-muted">No upcoming society events available.</p>
        </div>
      ) : (
        <div className="row">
          {/* {events.map((event) => ( */}
          {displayedEvents.map((event) => (
            <div className="col-12 col-md-6 col-lg-4 mb-4" key={event.event_id}>
              <div
                className="card border-0 shadow rounded-4 overflow-hidden h-100"
                style={{
                  transition: "0.3s ease",
                }}
              >
                {/* IMAGE SLIDER */}

                <div
                  style={{
                    height: "230px",
                    overflow: "hidden",
                    position: "relative",
                  }}
                >
                  {event.images?.length > 0 ? (
                    <div
                      id={`carousel-${event.event_id}`}
                      className="carousel slide h-100"
                      data-bs-ride="carousel"
                      data-bs-interval="2500"
                    >
                      {/* INDICATORS */}

                      {event.images.length > 1 && (
                        <div className="carousel-indicators">
                          {event.images.map((_, index) => (
                            <button
                              key={index}
                              type="button"
                              data-bs-target={`#carousel-${event.event_id}`}
                              data-bs-slide-to={index}
                              className={index === 0 ? "active" : ""}
                            ></button>
                          ))}
                        </div>
                      )}

                      {/* IMAGES */}

                      <div className="carousel-inner h-100">
                        {event.images.map((img, index) => (
                          <div
                            key={index}
                            className={`carousel-item h-100 ${
                              index === 0 ? "active" : ""
                            }`}
                          >
                            <img
                              src={`${ImgUrl}/${img.image_path}`}
                              alt=""
                              className="d-block w-100 h-100"
                              style={{
                                objectFit: "cover",
                              }}
                            />

                            {/* OVERLAY */}

                            <div
                              className="position-absolute top-0 start-0 w-100 h-100"
                              style={{
                                background:
                                  "linear-gradient(to top, rgba(0,0,0,0.5), transparent)",
                              }}
                            ></div>
                          </div>
                        ))}
                      </div>

                      {/* BUTTONS */}

                      {event.images.length > 1 && (
                        <>
                          <button
                            className="carousel-control-prev"
                            type="button"
                            data-bs-target={`#carousel-${event.event_id}`}
                            data-bs-slide="prev"
                          >
                            <span className="carousel-control-prev-icon"></span>
                          </button>

                          <button
                            className="carousel-control-next"
                            type="button"
                            data-bs-target={`#carousel-${event.event_id}`}
                            data-bs-slide="next"
                          >
                            <span className="carousel-control-next-icon"></span>
                          </button>
                        </>
                      )}
                    </div>
                  ) : (
                    <img
                      src="https://via.placeholder.com/500x300?text=No+Image"
                      alt=""
                      className="w-100 h-100"
                      style={{
                        objectFit: "cover",
                      }}
                    />
                  )}

                  {/* EVENT BADGE */}

                  <div
                    className="position-absolute top-0 start-0 m-3 px-3 py-1 rounded-pill text-white small fw-semibold"
                    style={{
                      background: "rgba(0,0,0,0.6)",
                      backdropFilter: "blur(5px)",
                      zIndex: 10,
                    }}
                  >
                    Event
                  </div>
                </div>

                {/* BODY */}

                <div className="card-body p-3">
                  <h5
                    className="fw-bold mb-2 text-dark"
                    
                  >
                    {event.title}
                  </h5>
                   <p
                    className="text-muted mb-0"
                    style={{
                      fontSize: "14px",
                      lineHeight: "23px",
                    }}
                  >
                    {event.short_description}
                  </p>

<div className="d-flex align-items-center justify-content-between">
                  <div className="d-flex align-items-center text-muted small">
                    <FaCalendarAlt className="me-2 text-primary" />

                    {event.event_date}
                  </div>

                

                  <div className="d-flex align-items-center text-muted small">
                    <FaClock className="me-2 text-danger" />

                    {event.event_time}
                  </div>
                  </div>

                 
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Events;
