
def get_colour_suggestions(dominant_colors):

    if not dominant_colors:
        return {
            "matching_colours": ["Black", "White", "Beige"],
            "colour_tip": "Try neutral accessories for a balanced look."
        }

    main_colour = dominant_colors[0].get("name", "Unknown").lower()

    colour_combinations = {
        "black": ["White", "Silver", "Gold", "Beige"],
        "white": ["Black", "Beige", "Gold", "Pastel Pink"],
        "red": ["Black", "Gold", "Cream", "Beige"],
        "maroon": ["Gold", "Cream", "Black", "Beige"],
        "green": ["Gold", "Cream", "Brown", "Beige"],
        "olive green": ["Cream", "Tan", "Brown", "Gold"],
        "sage green": ["Cream", "White", "Beige", "Gold"],
        "blue": ["White", "Silver", "Beige", "Nude"],
        "navy blue": ["White", "Gold", "Cream", "Tan"],
        "royal blue": ["Silver", "White", "Black", "Gold"],
        "yellow": ["White", "Brown", "Beige", "Gold"],
        "mustard yellow": ["Cream", "Chocolate Brown", "Olive Green", "Gold"],
        "golden yellow": ["White", "Brown", "Cream", "Olive Green"],
        "golden ochre": ["Cream", "Chocolate Brown", "Olive Green", "Gold"],
        "orange": ["Cream", "Brown", "Gold", "White"],
        "burnt orange": ["Beige", "Cream", "Chocolate Brown", "Olive Green"],
        "pink": ["White", "Silver", "Grey", "Beige"],
        "baby pink": ["White", "Silver", "Grey", "Lavender"],
        "peach": ["Cream", "White", "Gold", "Beige"],
        "purple": ["Silver", "White", "Black", "Cream"],
        "lavender": ["White", "Silver", "Pastel Pink", "Grey"],
        "brown": ["Cream", "Gold", "White", "Beige"],
        "beige": ["White", "Brown", "Gold", "Olive Green"],
        "grey": ["Black", "White", "Silver", "Pink"],
        "charcoal": ["White", "Silver", "Beige", "Burgundy"],
        "cream": ["Brown", "Gold", "Olive Green", "Maroon"],
    }

    matching_colours = colour_combinations.get(
        main_colour,
        ["Black", "White", "Beige", "Gold"]
    )

    return {
        "matching_colours": matching_colours,
        "colour_tip": (
            f"Your dominant outfit colour is {main_colour.title()}. "
            f"Try {', '.join(matching_colours[:3])} "
            "accessories for a coordinated look."
        )
    }


def calculate_compatibility_score(
    occasion, style, season, dominant_colors
):
    known_colours = {
        "black", "white", "red", "maroon", "green",
        "olive green", "sage green", "blue", "navy blue",
        "royal blue", "yellow", "mustard yellow",
        "golden yellow", "golden ochre", "orange",
        "burnt orange", "pink", "baby pink", "peach",
        "purple", "lavender", "brown", "beige", "grey",
        "charcoal", "cream"
    }

    valid_occasions = {
        "casual", "college", "office", "date night",
        "party", "wedding", "vacation"
    }

    valid_styles = {
        "minimal", "streetwear", "old money",
        "bohemian", "elegant", "vintage", "indo-western"
    }

    valid_seasons = {
        "all season", "summer", "winter", "monsoon"
    }

    # 1. Colour coordination: 35 points
    if dominant_colors:
        main_colour = dominant_colors[0].get("name", "").lower()
        colour_score = 35 if main_colour in known_colours else 22
    else:
        colour_score = 18

    # 2. Occasion suitability: 25 points
    occasion_score = 25 if occasion.lower() in valid_occasions else 15

    # 3. Style consistency: 25 points
    style_score = 25 if style.lower() in valid_styles else 15

    # 4. Seasonal suitability: 15 points
    season_score = 15 if season.lower() in valid_seasons else 9

    total_score = (
        colour_score +
        occasion_score +
        style_score +
        season_score
    )

    if total_score >= 90:
        grade = "Excellent"
        message = "Your outfit has excellent styling compatibility!"
    elif total_score >= 75:
        grade = "Very Good"
        message = "Your outfit looks well coordinated."
    elif total_score >= 60:
        grade = "Good"
        message = "Your outfit has good styling potential."
    else:
        grade = "Needs Improvement"
        message = "Try experimenting with colours and styling choices."

    return {
        "total": total_score,
        "grade": grade,
        "message": message,
        "breakdown": {
            "colour_coordination": {
                "score": colour_score,
                "maximum": 35
            },
            "occasion_suitability": {
                "score": occasion_score,
                "maximum": 25
            },
            "style_consistency": {
                "score": style_score,
                "maximum": 25
            },
            "seasonal_suitability": {
                "score": season_score,
                "maximum": 15
            }
        }
    }


def generate_recommendations(occasion, style, season, dominant_colors):

    recommendations = {
        "shoes": [],
        "bags": [],
        "accessories": [],
        "styling_tips": []
    }

    style = style.lower().strip()
    occasion = occasion.lower().strip()
    season = season.lower().strip()

    style_recommendations = {
        "minimal": {
            "shoes": ["White sneakers", "Nude flats", "Minimal heels"],
            "bags": ["Structured handbag", "Minimal shoulder bag"],
            "accessories": [
                "Delicate necklace", "Minimal watch", "Small hoop earrings"
            ]
        },
        "streetwear": {
            "shoes": ["Chunky sneakers", "High-top sneakers"],
            "bags": ["Crossbody bag", "Mini backpack"],
            "accessories": [
                "Statement sunglasses", "Cap", "Layered chains"
            ]
        },
        "old money": {
            "shoes": ["Loafers", "Ballet flats", "Classic heels"],
            "bags": ["Structured leather handbag", "Classic shoulder bag"],
            "accessories": [
                "Pearl earrings", "Elegant watch", "Delicate bracelet"
            ]
        },
        "bohemian": {
            "shoes": ["Strappy sandals", "Suede boots", "Ethnic flats"],
            "bags": ["Woven tote bag", "Fringe shoulder bag"],
            "accessories": [
                "Layered necklaces", "Boho earrings", "Beaded bracelets"
            ]
        },
        "elegant": {
            "shoes": ["Classic heels", "Pointed-toe pumps"],
            "bags": ["Clutch bag", "Elegant mini handbag"],
            "accessories": [
                "Statement earrings", "Delicate bracelet", "Elegant necklace"
            ]
        },
        "vintage": {
            "shoes": ["Mary Jane shoes", "Vintage heels"],
            "bags": ["Retro handbag", "Vintage shoulder bag"],
            "accessories": [
                "Pearl accessories", "Retro sunglasses", "Vintage earrings"
            ]
        },
        "indo-western": {
            "shoes": [
                "Embroidered juttis", "Kolhapuri sandals", "Ethnic heels"
            ],
            "bags": ["Potli bag", "Embroidered clutch"],
            "accessories": [
                "Oxidised earrings", "Statement bangles", "Ethnic necklace"
            ]
        }
    }

    selected_style = style_recommendations.get(
        style,
        {
            "shoes": ["Comfortable flats", "Classic sneakers"],
            "bags": ["Everyday shoulder bag"],
            "accessories": ["Minimal earrings", "Classic watch"]
        }
    )

    for category in ["shoes", "bags", "accessories"]:
        recommendations[category] = selected_style[category].copy()

    occasion_tips = {
        "college": "Choose comfortable and practical everyday accessories.",
        "office": "Keep your accessories polished and professional.",
        "date night": "Add one statement accessory to elevate your look.",
        "party": "Experiment with statement accessories and dressy footwear.",
        "wedding": "Choose elegant footwear and occasion-appropriate jewellery.",
        "vacation": "Prioritise lightweight bags and comfortable footwear."
    }

    recommendations["styling_tips"].append(
        occasion_tips.get(
            occasion,
            "Keep your outfit balanced and comfortable."
        )
    )

    season_tips = {
        "summer": "Prefer breathable fabrics, sunglasses and lightweight accessories.",
        "winter": "Add a stylish jacket, boots or a scarf.",
        "monsoon": "Choose water-resistant bags and non-slip footwear."
    }

    recommendations["styling_tips"].append(
        season_tips.get(
            season,
            "Choose accessories suitable for the current weather."
        )
    )

    colour_analysis = get_colour_suggestions(dominant_colors)

    detected_colours = [
        color.get("name", "Unknown")
        for color in dominant_colors
    ]

    recommendations["detected_colours"] = detected_colours
    recommendations["colour_analysis"] = colour_analysis

    matching = colour_analysis["matching_colours"]

    recommendations["styling_tips"].append(
        f"Try combining your outfit with {matching[0]} and {matching[1]} accents."
    )

    main_colour = detected_colours[0].lower() if detected_colours else ""

    if main_colour in ["mustard yellow", "golden yellow", "golden ochre"]:
        recommendations["shoes"] = [
            "Nude strappy heels",
            "Tan sandals",
            "Brown block heels"
        ]
        recommendations["bags"] = [
            "Chocolate brown handbag",
            "Beige shoulder bag",
            "Tan mini bag"
        ]
        recommendations["accessories"] = [
            "Gold hoop earrings",
            "Delicate gold necklace",
            "Gold bracelet"
        ]

    elif main_colour in ["orange", "burnt orange"]:
        recommendations["shoes"] = [
            "Nude heels",
            "Tan sandals",
            "Brown flats"
        ]
        recommendations["bags"] = [
            "Cream handbag",
            "Tan shoulder bag",
            "Brown clutch"
        ]
        recommendations["accessories"] = [
            "Gold statement earrings",
            "Minimal gold necklace",
            "Gold bangles"
        ]

    # Add outfit compatibility score
    recommendations["compatibility_score"] = calculate_compatibility_score(
        occasion,
        style,
        season,
        dominant_colors
    )

    return recommendations
