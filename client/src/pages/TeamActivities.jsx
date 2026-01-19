'use client';

import React, { useState } from 'react';
import teamActivitiesData from '../data/teamActivities.json';

// Get activities and sanity count from JSON file
const activities = teamActivitiesData.activities;
const sanityCount = teamActivitiesData.sanityCount;

export default function TeamActivities() {
    const [selectedActivity, setSelectedActivity] = useState(0);

    return (
        <div style={{
            width: '100%',
            minHeight: '100vh',
            background: '#F5F6FA',
            borderRadius: '50px 0px 0px 50px',
            boxShadow: '0px 4px 7.5px rgba(0, 0, 0, 0.3)',
            padding: '30px 40px',
            boxSizing: 'border-box',
            position: 'relative',
            overflow: 'hidden',
        }}>
            {/* Title */}
            <h1 style={{
                fontFamily: 'Roboto, sans-serif',
                fontStyle: 'normal',
                fontWeight: 900,
                fontSize: '28px',
                lineHeight: '24px',
                letterSpacing: '-0.005em',
                color: '#356F92',
                marginBottom: '20px',
                marginTop: 0,
            }}>
                Team Activities
            </h1>

            {/* Stats Card */}
            <div style={{
                boxSizing: 'border-box',
                width: '100%',
                maxWidth: '650px',
                height: 'auto',
                minHeight: '100px',
                background: '#FFFFFF',
                border: '1px solid rgba(0, 0, 0, 0.2)',
                boxShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
                borderRadius: '30px',
                padding: '16px 40px 20px',
                marginBottom: '25px',
            }}>
                <div style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 600,
                    fontSize: '18px',
                    lineHeight: '24px',
                    color: '#000000',
                    marginBottom: '10px',
                }}>
                    Count of Sanity:
                </div>

                <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
                    {/* MPC */}
                    <div>
                        <div style={{
                            fontFamily: 'Inter, sans-serif',
                            fontWeight: 400,
                            fontSize: '16px',
                            lineHeight: '20px',
                            color: '#000000',
                            marginBottom: '6px',
                        }}>
                            MPC
                        </div>
                        <div style={{
                            width: '120px',
                            height: '28px',
                            background: '#EC6E29',
                            borderRadius: '0px 30px 30px 30px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}>
                            <span style={{
                                fontFamily: 'Inter, sans-serif',
                                fontWeight: 700,
                                fontSize: '16px',
                                lineHeight: '20px',
                                color: '#FFFFFF',
                            }}>{sanityCount.mpc}</span>
                        </div>
                    </div>

                    {/* NaMo Engagements */}
                    <div>
                        <div style={{
                            fontFamily: 'Inter, sans-serif',
                            fontWeight: 400,
                            fontSize: '16px',
                            lineHeight: '20px',
                            color: '#000000',
                            marginBottom: '6px',
                        }}>
                            NaMo Engagements
                        </div>
                        <div style={{
                            width: '120px',
                            height: '24px',
                            background: '#47D764',
                            borderRadius: '0px 30px 30px 30px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}>
                            <span style={{
                                fontFamily: 'Inter, sans-serif',
                                fontWeight: 700,
                                fontSize: '16px',
                                lineHeight: '20px',
                                color: '#FFFFFF',
                            }}>{sanityCount.namoEngagements}</span>
                        </div>
                    </div>

                    {/* JioJoin */}
                    <div>
                        <div style={{
                            fontFamily: 'Inter, sans-serif',
                            fontWeight: 400,
                            fontSize: '16px',
                            lineHeight: '20px',
                            color: '#000000',
                            marginBottom: '6px',
                        }}>
                            JioJoin
                        </div>
                        <div style={{
                            width: '130px',
                            height: '26px',
                            background: '#88237C',
                            borderRadius: '0px 30px 30px 30px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}>
                            <span style={{
                                fontFamily: 'Inter, sans-serif',
                                fontWeight: 700,
                                fontSize: '16px',
                                lineHeight: '20px',
                                color: '#FFFFFF',
                            }}>{sanityCount.jioJoin}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Area - Responsive flex */}
            <div style={{
                display: 'flex',
                gap: '20px',
                width: '100%',
            }}>
                {/* Table */}
                <div style={{
                    width: '350px',
                    minWidth: '300px',
                    maxHeight: '500px',
                    border: '1px solid rgba(0, 0, 0, 0.2)',
                    boxShadow: '0px 2px 12.3px rgba(0, 0, 0, 0.11)',
                    borderRadius: '10px',
                    overflow: 'hidden',
                    display: 'flex',
                    flexShrink: 0,
                }}>
                    {/* Rank Column */}
                    <div style={{
                        width: '70px',
                        flexShrink: 0,
                        display: 'flex',
                        flexDirection: 'column',
                    }}>
                        {/* Header */}
                        <div style={{
                            boxSizing: 'border-box',
                            width: '70px',
                            height: '60px',
                            background: '#E3F5FF',
                            borderBottom: '2px solid #356F92',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}>
                            <span style={{
                                fontFamily: 'Roboto, sans-serif',
                                fontWeight: 400,
                                fontSize: '14px',
                                lineHeight: '20px',
                                color: '#000000',
                            }}>Rank</span>
                        </div>

                        {/* Rank Rows */}
                        {activities.map((_, index) => (
                            <div
                                key={index}
                                style={{
                                    boxSizing: 'border-box',
                                    width: '70px',
                                    height: '48px',
                                    background: selectedActivity === index ? '#356F92' : '#FFFFFF',
                                    borderBottom: '1px solid #E0E0E0',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                }}
                                onClick={() => setSelectedActivity(index)}
                            >
                                <span style={{
                                    fontFamily: 'Roboto, sans-serif',
                                    fontWeight: selectedActivity === index ? 900 : 400,
                                    fontSize: '14px',
                                    lineHeight: '20px',
                                    color: selectedActivity === index ? '#FFFFFF' : '#000000',
                                }}>{index + 1}</span>
                            </div>
                        ))}
                    </div>

                    {/* Activities Column */}
                    <div style={{
                        width: '280px',
                        flexShrink: 0,
                        display: 'flex',
                        flexDirection: 'column',
                    }}>
                        {/* Header */}
                        <div style={{
                            boxSizing: 'border-box',
                            width: '280px',
                            height: '60px',
                            background: '#E3F5FF',
                            borderBottom: '2px solid #356F92',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}>
                            <span style={{
                                fontFamily: 'Roboto, sans-serif',
                                fontWeight: 400,
                                fontSize: '14px',
                                lineHeight: '20px',
                                color: '#000000',
                            }}>All Activities</span>
                        </div>

                        {/* Activity Rows */}
                        {activities.map((activity, index) => (
                            <div
                                key={activity.id}
                                style={{
                                    boxSizing: 'border-box',
                                    width: '280px',
                                    height: '48px',
                                    background: selectedActivity === index ? '#356F92' : '#FFFFFF',
                                    borderBottom: '1px solid #E0E0E0',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                }}
                                onClick={() => setSelectedActivity(index)}
                            >
                                <span style={{
                                    fontFamily: 'Roboto, sans-serif',
                                    fontWeight: selectedActivity === index ? 900 : 400,
                                    fontSize: '14px',
                                    lineHeight: '20px',
                                    color: selectedActivity === index ? '#FFFFFF' : '#000000',
                                    textAlign: 'center',
                                }}>{activity.name}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Details Panel */}
                <div style={{
                    boxSizing: 'border-box',
                    flex: 1,
                    minWidth: '300px',
                    maxWidth: '100%',
                    maxHeight: '100%',
                    background: '#FFFFFF',
                    border: '1px solid rgba(0, 0, 0, 0.2)',
                    boxShadow: '0px 2px 12.3px rgba(0, 0, 0, 0.11)',
                    borderRadius: '10px',
                    padding: '24px 20px 12px',
                    overflowY: 'auto',
                    overflowX: 'hidden',
                }}>
                    {/* Title */}
                    <h2 style={{
                        fontFamily: 'Roboto, sans-serif',
                        fontWeight: 900,
                        fontSize: '14px',
                        lineHeight: '20px',
                        color: '#000000',
                        marginBottom: '16px',
                        marginTop: 0,
                    }}>
                        {activities[selectedActivity]?.title}
                    </h2>

                    {/* Banner Image Placeholder */}
                    <div style={{
                        width: '100%',
                        height: '140px',
                        background: 'linear-gradient(135deg, #4A90A4 0%, #356F92 100%)',
                        borderRadius: '10px',
                        marginBottom: '16px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}>
                        <span style={{
                            fontFamily: 'Roboto, sans-serif',
                            fontSize: '20px',
                            fontWeight: 700,
                            color: '#FFFFFF',
                        }}>
                            {activities[selectedActivity]?.name}
                        </span>
                    </div>

                    {/* Description */}
                    <p style={{
                        fontFamily: 'Roboto, sans-serif',
                        fontWeight: 400,
                        fontSize: '13px',
                        lineHeight: '20px',
                        textAlign: 'center',
                        color: '#000000',
                        marginBottom: '16px',
                    }}>
                        {activities[selectedActivity]?.description}
                    </p>

                    {/* Activity Details Section */}
                    <h3 style={{
                        fontFamily: 'Roboto, sans-serif',
                        fontWeight: 600,
                        fontSize: '16px',
                        lineHeight: '20px',
                        color: '#356F92',
                        marginBottom: '12px',
                        marginTop: 0,
                    }}>
                        Activity Details
                    </h3>

                    <div style={{
                        fontFamily: 'Roboto, sans-serif',
                        fontWeight: 400,
                        fontSize: '13px',
                        lineHeight: '20px',
                        color: '#000000',
                        whiteSpace: 'pre-line',
                    }}>
                        {activities[selectedActivity]?.details}
                    </div>
                </div>
            </div>
        </div>
    );
}